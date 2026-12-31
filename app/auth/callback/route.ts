import { NextResponse } from 'next/server';
import { supabase } from '@/app/lib/supabase';
import { signJWT } from '@/app/lib/jwt';

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const error = requestUrl.searchParams.get('error');
  const error_description = requestUrl.searchParams.get('error_description');

  const origin = requestUrl.origin;
  const rawNext = requestUrl.searchParams.get('next') || '/';
  // Strictly enforce safe same-origin relative redirect path (prevents open-redirect)
  const safeNext = rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/';
  const redirectTarget = `${origin}${safeNext}`;

  if (error) {
    return NextResponse.redirect(`${origin}/?error=${encodeURIComponent(error_description || error || 'OAuth Failed')}`);
  }

  if (code) {
    try {
      const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
      
      if (exchangeError) {
        return NextResponse.redirect(`${origin}/?error=${encodeURIComponent(exchangeError.message || 'Failed to establish session')}`);
      }

      if (data?.user) {
        const email = data.user.email || '';
        const name = data.user.user_metadata?.full_name || data.user.user_metadata?.name || email.split('@')[0];
        const picture = data.user.user_metadata?.avatar_url || data.user.user_metadata?.picture || undefined;
        const team = data.user.user_metadata?.team || 'Scuderia Ferrari / Paddock Telemetry';
        const provider = data.user.app_metadata?.provider || 'google';

        const now = Math.floor(Date.now() / 1000);
        const expTime = now + (24 * 60 * 60);

        const payload = {
          sub: email,
          name: name,
          email: email,
          picture: picture,
          provider: provider,
          role: provider === 'google' ? 'Google OAuth Verified Engineer' : 'Paddock Verified Engineer',
          team: team,
          iat: now,
          exp: expTime
        };

        const token = await signJWT(payload);
        const response = NextResponse.redirect(redirectTarget);

        response.cookies.set({
          name: 'paddock_auth_token',
          value: token,
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 24 * 60 * 60,
          path: '/'
        });

        return response;
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to establish session';
      return NextResponse.redirect(`${origin}/?error=${encodeURIComponent(msg)}`);
    }
  }

  // Success / Default: Redirect to target or home page with NO stale query parameters
  return NextResponse.redirect(redirectTarget);
}
