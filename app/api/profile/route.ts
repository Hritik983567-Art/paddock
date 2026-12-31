import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyJWT } from '../../lib/jwt';

function extractToken(request: Request): string | undefined {
  const authHeader = request.headers.get('authorization')?.replace('Bearer ', '');
  if (authHeader) return authHeader;
  const cookieHeader = request.headers.get('cookie');
  if (cookieHeader) {
    const match = cookieHeader.match(/paddock_auth_token=([^;]+)/);
    if (match) return match[1];
  }
  return undefined;
}

function getSupabaseAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseServiceKey || supabaseUrl.includes('placeholder')) {
    return null;
  }
  return createClient(supabaseUrl, supabaseServiceKey);
}

async function resolveAuthenticatedIdentity(request: Request) {
  const token = extractToken(request);
  if (!token) {
    return { error: NextResponse.json({ success: false, message: 'Authentication required.' }, { status: 401 }) };
  }
  const payload = await verifyJWT(token);
  if (!payload) {
    return { error: NextResponse.json({ success: false, message: 'Invalid or expired session token.' }, { status: 401 }) };
  }
  const email = String(payload.email || payload.sub || '').trim().toLowerCase();
  const uid = typeof payload.uid === 'string' && payload.uid.length > 0 ? payload.uid : undefined;
  return { email, uid, payload };
}

export async function GET(request: Request) {
  const auth = await resolveAuthenticatedIdentity(request);
  if (auth.error) return auth.error;

  const supabaseAdmin = getSupabaseAdmin();
  if (!supabaseAdmin) {
    return NextResponse.json(
      { success: false, message: 'Profile database service is not configured on this server.' },
      { status: 503 }
    );
  }

  try {
    let query = supabaseAdmin
      .from('profiles')
      .select('id, email, full_name, preferred_team, role, created_at, updated_at');
    query = auth.uid ? query.eq('id', auth.uid) : query.eq('email', auth.email);

    const { data, error } = await query.maybeSingle();
    if (error) {
      return NextResponse.json(
        { success: false, message: error.message || 'Unable to retrieve profile.' },
        { status: 502 }
      );
    }
    if (!data) {
      return NextResponse.json(
        { success: false, message: 'No Supabase profile record found for this account.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, profile: data });
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, message: err instanceof Error ? err.message : 'Profile lookup failed.' },
      { status: 502 }
    );
  }
}

export async function PATCH(request: Request) {
  const auth = await resolveAuthenticatedIdentity(request);
  if (auth.error) return auth.error;

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        { success: false, message: 'Invalid JSON body. Expected object.' },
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

  // Strictly whitelist mutable display fields — role cannot be changed via API
  const patch: Record<string, string> = {};
  if (typeof body.full_name === 'string') {
    const trimmed = body.full_name.trim().slice(0, 120);
    if (trimmed.length === 0) {
      return NextResponse.json({ success: false, message: 'Display name cannot be empty.' }, { status: 400 });
    }
    patch.full_name = trimmed;
  }
  if (typeof body.preferred_team === 'string') {
    patch.preferred_team = body.preferred_team.trim().slice(0, 120);
  }
  if (Object.keys(patch).length === 0) {
    return NextResponse.json(
      { success: false, message: 'No valid updatable fields provided (allowed: full_name, preferred_team).' },
      { status: 400 }
    );
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (!supabaseAdmin) {
    return NextResponse.json(
      { success: false, message: 'Profile database service is not configured on this server.' },
      { status: 503 }
    );
  }

  try {
    let query = supabaseAdmin
      .from('profiles')
      .update(patch);
    query = auth.uid ? query.eq('id', auth.uid) : query.eq('email', auth.email);

    const { data, error } = await query
      .select('id, email, full_name, preferred_team, role, created_at, updated_at')
      .maybeSingle();

    if (error) {
      return NextResponse.json(
        { success: false, message: error.message || 'Unable to update profile.' },
        { status: 502 }
      );
    }
    if (!data) {
      return NextResponse.json(
        { success: false, message: 'No Supabase profile record found for this account.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, profile: data });
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, message: err instanceof Error ? err.message : 'Profile update failed.' },
      { status: 502 }
    );
  }
}
