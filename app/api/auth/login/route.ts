import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { signJWT } from '../../../lib/jwt';
import { checkRateLimit } from '../../../lib/rateLimit';

export async function POST(request: Request) {
  try {
    // 1. Rate Limiting Check
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    const rateLimit = checkRateLimit(ip, 10, 15 * 60 * 1000);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, message: 'Too many authentication attempts. Please try again in 15 minutes.' },
        { status: 429 }
      );
    }

    let body: Record<string, unknown>;
    try {
      const parsed = await request.json();
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return NextResponse.json(
          { success: false, message: 'Invalid request body. Expected JSON object.' },
          { status: 400 }
        );
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { success: false, message: 'Malformed JSON request body.' },
        { status: 400 }
      );
    }

    const { username, email, password, remember, isDevBypass } = body as {
      username?: string;
      email?: string;
      password?: string;
      remember?: boolean;
      isDevBypass?: boolean;
    };
    const host = request.headers.get('host') || '';
    const devBypassEnabled = process.env.ENABLE_DEV_AUTH_BYPASS === 'true';
    const isLocalhost =
      process.env.NODE_ENV === 'development' &&
      devBypassEnabled &&
      (host.includes('localhost') || host.includes('127.0.0.1'));

    const targetEmail = (email || username || (isDevBypass ? 'engineer@paddock.racing' : '')).trim();

    const isDevCredential =
      isLocalhost && (
        Boolean(isDevBypass) ||
        password === 'paddock2026' ||
        targetEmail.toLowerCase() === 'engineer@paddock.racing' ||
        targetEmail.toLowerCase() === 'admin@paddock.f1' ||
        targetEmail.toLowerCase() === 'dev@paddock.racing'
      );

    // 2. Validate Input Presence
    if (!isDevCredential && (!targetEmail || !password || password.length < 6)) {
      return NextResponse.json(
        { success: false, message: 'Invalid credentials. Password must be at least 6 characters.' },
        { status: 401 }
      );
    }

    // 3. Authenticate against Supabase Auth (with local dev fallback)
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    let resolvedName = targetEmail.includes('@') ? targetEmail.split('@')[0] : targetEmail;
    let resolvedTeam = 'Scuderia Ferrari / Paddock Pit-Wall';
    let resolvedPicture: string | undefined;
    let resolvedUid: string | undefined;

    if (!isDevCredential && supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('placeholder')) {
      const supabaseServer = createClient(supabaseUrl, supabaseAnonKey);
      const { data, error } = await supabaseServer.auth.signInWithPassword({
        email: targetEmail,
        password: password || '',
      });

      if (error) {
        // If testing on localhost with dev password, permit fallback
        if (isLocalhost && password === 'paddock2026') {
          // Fall through to dev token generation
        } else {
          return NextResponse.json(
            { success: false, message: error.message || 'Invalid email or password.' },
            { status: 401 }
          );
        }
      } else if (!data?.session || !data?.user) {
        return NextResponse.json(
          { success: false, message: 'Session failed to initiate with Supabase Auth.' },
          { status: 401 }
        );
      } else {
        const meta = data.user.user_metadata || {};
        resolvedUid = data.user.id;
        resolvedName = meta.full_name || meta.name || resolvedName;
        resolvedTeam = meta.team || resolvedTeam;
        resolvedPicture = meta.avatar_url || meta.picture;
      }
    }

    const now = Math.floor(Date.now() / 1000);
    const durationDays = remember ? 30 : 1;
    const expTime = now + (durationDays * 24 * 60 * 60);

    const payload = {
      sub: resolvedUid || targetEmail,
      uid: resolvedUid,
      name: resolvedName,
      email: targetEmail,
      picture: resolvedPicture,
      role: targetEmail.toLowerCase().includes('admin') ? 'Chief Race Engineer' : 'Telemetry Analyst',
      team: resolvedTeam,
      iat: now,
      exp: expTime
    };

    const token = await signJWT(payload);

    const response = NextResponse.json({
      success: true,
      token,
      user: {
        id: resolvedUid,
        username: targetEmail,
        name: resolvedName,
        email: targetEmail,
        role: payload.role,
        team: payload.team,
        picture: resolvedPicture,
        expiresAt: payload.exp
      }
    });

    const cookieConfig: {
      httpOnly: boolean;
      secure: boolean;
      sameSite: 'lax' | 'strict' | 'none';
      path: string;
      maxAge?: number;
    } = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/'
    };

    if (remember) {
      cookieConfig.maxAge = 30 * 24 * 60 * 60;
    }

    response.cookies.set('paddock_auth_token', token, cookieConfig);

    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: 'Authentication server error.' },
      { status: 500 }
    );
  }
}
