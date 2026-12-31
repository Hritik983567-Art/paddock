import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyJWT } from '../../lib/jwt';

/**
 * Authenticated Account Deletion Route (DELETE /api/account)
 * Never fakes success: verifies active HttpOnly JWT session, locates the real Supabase Auth user,
 * deletes them via service role (cascading public.profiles & public.telemetry_presets), and clears cookie.
 */
export async function DELETE(request: Request) {
  try {
    const authHeader = request.headers.get('authorization')?.replace('Bearer ', '');
    const cookieHeader = request.headers.get('cookie');
    let cookieToken: string | undefined;
    if (cookieHeader) {
      const match = cookieHeader.match(/paddock_auth_token=([^;]+)/);
      if (match) cookieToken = match[1];
    }

    const token = authHeader || cookieToken;
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Authentication required to delete account.' },
        { status: 401 }
      );
    }

    const payload = await verifyJWT(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired session token.' },
        { status: 401 }
      );
    }

    const email = String(payload.email || payload.sub || '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { success: false, message: 'Unable to determine account email from active session.' },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !supabaseServiceKey || supabaseUrl.includes('placeholder')) {
      return NextResponse.json(
        { success: false, message: 'Account deletion service is not configured on this server.' },
        { status: 503 }
      );
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const verifiedUid = typeof payload.uid === 'string' && payload.uid.length > 0 ? payload.uid : undefined;
    let targetUser: { id: string; email?: string } | null = null;

    // 1. Prefer securely verified Supabase UUID directly (no pagination risk)
    if (verifiedUid) {
      const { data: byId, error: byIdError } = await supabaseAdmin.auth.admin.getUserById(verifiedUid);
      if (byIdError) {
        return NextResponse.json(
          { success: false, message: byIdError.message || 'Unable to verify account in Supabase Auth.' },
          { status: 500 }
        );
      }
      if (byId?.user && (!byId.user.email || byId.user.email.toLowerCase() === email)) {
        targetUser = { id: byId.user.id, email: byId.user.email };
      }
    }

    // 2. Fallback: properly paginated lookup by verified session email (handles >50 users)
    if (!targetUser) {
      const perPage = 200;
      const maxPages = 50;
      for (let page = 1; page <= maxPages; page++) {
        const { data: pageData, error: listError } = await supabaseAdmin.auth.admin.listUsers({ page, perPage });
        if (listError) {
          return NextResponse.json(
            { success: false, message: listError.message || 'Unable to verify account in Supabase Auth.' },
            { status: 500 }
          );
        }
        const users = pageData?.users || [];
        const match = users.find((u) => u.email?.toLowerCase() === email);
        if (match) {
          targetUser = { id: match.id, email: match.email };
          break;
        }
        if (users.length < perPage) break;
      }
    }

    if (!targetUser) {
      return NextResponse.json(
        { success: false, message: 'No matching Supabase Auth account found for this session (local dev sessions cannot be deleted from Supabase).' },
        { status: 404 }
      );
    }

    // Safety guard: ensure email matches before deleting
    if (targetUser.email && targetUser.email.toLowerCase() !== email) {
      return NextResponse.json(
        { success: false, message: 'Account identity mismatch. Deletion aborted.' },
        { status: 403 }
      );
    }

    const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(targetUser.id);
    if (deleteError) {
      return NextResponse.json(
        { success: false, message: deleteError.message || 'Failed to delete account.' },
        { status: 500 }
      );
    }

    const response = NextResponse.json({
      success: true,
      message: 'Your Paddock account and associated profile records have been deleted.',
    });
    response.cookies.set('paddock_auth_token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });
    return response;
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, message: err instanceof Error ? err.message : 'Account deletion error.' },
      { status: 500 }
    );
  }
}
