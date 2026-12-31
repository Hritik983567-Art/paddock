import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { signJWT } from '../../../lib/jwt';
import { checkRateLimit } from '../../../lib/rateLimit';

export async function POST(request: Request) {
  try {
    // 1. Rate Limiting Check
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    const rateLimit = checkRateLimit(ip, 15, 15 * 60 * 1000);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, message: 'Too many registration requests from this IP. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, password, team } = body;
    const cleanEmail = (email || '').trim();

    if (!cleanEmail || !password || password.length < 6) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email and password of at least 6 characters.' },
        { status: 400 }
      );
    }

    // 2. Supabase Admin user creation — NEVER fake success if Supabase is unconfigured or fails
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceKey || supabaseUrl.includes('placeholder')) {
      return NextResponse.json(
        { success: false, message: 'Registration service is not configured on this server.' },
        { status: 503 }
      );
    }

    try {
      const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
      const { data: created, error: createError } = await supabaseAdmin.auth.admin.createUser({
        email: cleanEmail,
        password: password,
        email_confirm: true,
        user_metadata: {
          full_name: name || cleanEmail.split('@')[0],
          team: team || 'Scuderia Ferrari / Paddock Telemetry'
        }
      });

      if (createError) {
        const msg = (createError.message || '').toLowerCase();
        if (msg.includes('already') || msg.includes('registered') || msg.includes('exists')) {
          return NextResponse.json(
            { success: false, message: 'An account with this email already exists. Please sign in instead.' },
            { status: 409 }
          );
        }
        if (msg.includes('fetch failed') || msg.includes('network') || msg.includes('econn') || msg.includes('timeout') || msg.includes('enotfound')) {
          return NextResponse.json(
            { success: false, message: 'Authentication provider is currently unreachable. Please try again later.' },
            { status: 502 }
          );
        }
        return NextResponse.json(
          { success: false, message: createError.message || 'Unable to register account.' },
          { status: 400 }
        );
      }

      if (!created?.user?.id) {
        return NextResponse.json(
          { success: false, message: 'Upstream authentication provider did not return a created user.' },
          { status: 502 }
        );
      }

      // 3. Issue local JWT session cookie ONLY after real registration succeeded
      const now = Math.floor(Date.now() / 1000);
      const expTime = now + (24 * 60 * 60);

      const payload = {
        sub: created.user.id,
        uid: created.user.id,
        name: name || cleanEmail.split('@')[0],
        email: cleanEmail,
        role: 'Paddock Verified Engineer',
        team: team || 'Scuderia Ferrari / Paddock Telemetry',
        iat: now,
        exp: expTime
      };

      const token = await signJWT(payload);

      const response = NextResponse.json({
        success: true,
        token,
        message: 'Account registered and confirmed successfully.',
        user: {
          id: created.user.id,
          username: cleanEmail,
          name: payload.name,
          email: cleanEmail,
          role: payload.role,
          team: payload.team,
          expiresAt: payload.exp
        }
      });

      response.cookies.set('paddock_auth_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
      });

      return response;
    } catch (upstreamError: unknown) {
      const msg = upstreamError instanceof Error ? upstreamError.message : 'Authentication provider is currently unreachable.';
      return NextResponse.json(
        { success: false, message: `Registration failed: ${msg}` },
        { status: 502 }
      );
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Registration server error. Please try again.';
    return NextResponse.json(
      { success: false, message: msg },
      { status: 500 }
    );
  }
}
