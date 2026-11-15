// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — WORKER SUPABASE CLIENT (SERVICE ROLE)
// ==============================================================================

import { createClient, SupabaseClient } from '@supabase/supabase-js';

export function getWorkerSupabaseClient(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.warn('[WorkerSupabase] SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing. Supabase persistence disabled.');
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });
}
