import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { NextRequest } from 'next/server';
import { createEmptySession, getCompoundMeta } from '../app/lib/liveTelemetryService';
import { GET as weatherGET } from '../app/api/weather/route';
import { POST as loginPOST } from '../app/api/auth/login/route';
import { GET as profileGET, PATCH as profilePATCH } from '../app/api/profile/route';
import { GET as telemetryGET } from '../app/api/live/telemetry/route';

const root = path.resolve(__dirname, '..');

describe('Critical Data Integrity & Backend Regression Suite', () => {
  it('liveTelemetryService starts genuinely empty in LIVE and HISTORICAL modes (no DEMO leak)', () => {
    const live = createEmptySession('LIVE');
    expect(live.drivers).toEqual([]);
    expect(live.stints).toEqual([]);
    expect(live.pitStops).toEqual([]);
    expect(live.raceControl).toEqual([]);
    expect(live.flagStatus).toBe('STANDBY');
    expect(live.weather.airTemp).toBe('—');
    expect(live.connectionStatus).toBe('DISCONNECTED');

    const hist = createEmptySession('HISTORICAL');
    expect(hist.drivers).toEqual([]);
    expect(hist.mode).toBe('HISTORICAL');

    expect(getCompoundMeta(null).name).toBe('Unavailable');
    expect(getCompoundMeta('UNKNOWN').name).toBe('Unavailable');
  });

  it('app/live/page.tsx defaults to LIVE mode and removes DEMO PREVIEW UI controls', () => {
    const src = fs.readFileSync(path.join(root, 'app/live/page.tsx'), 'utf8');
    expect(src).not.toContain("useLiveTelemetry('DEMO')");
    expect(src).not.toContain('DEMO PREVIEW');
    expect(src).not.toContain("telemetryMode === 'DEMO'");
    expect(src).toContain("useLiveTelemetry('LIVE')");
    expect(src).toContain(': [];');

    const headerSrc = fs.readFileSync(path.join(root, 'app/components/live/LiveRaceControlHeader.tsx'), 'utf8');
    expect(headerSrc).not.toContain('DEMO PREVIEW');
    expect(headerSrc).not.toContain("id: 'DEMO'");
  });

  it('VenueHeritageLeaderboard contains zero Math.random(), zero fake confidence, and zero hardcoded form scores', () => {
    const src = fs.readFileSync(path.join(root, 'app/lab/components/VenueHeritageLeaderboard.tsx'), 'utf8');
    const codeOnly = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeOnly).not.toContain('Math.random()');
    expect(codeOnly).not.toContain('modelConfidenceOverallPct: 92.4');
    expect(codeOnly).not.toContain('let formScore = 50');
    expect(codeOnly).not.toContain('Monte Carlo Simulation');
  });

  it('app/api/live/telemetry/route.ts fetches real OpenF1 endpoints with no hardcoded roster/tyre/pit defaults', () => {
    const src = fs.readFileSync(path.join(root, 'app/api/live/telemetry/route.ts'), 'utf8');
    expect(src).not.toContain('OFFICIAL_2026_DRIVER_ROSTER');
    expect(src).not.toContain("tyre: 'S' as const");
    expect(src).not.toContain('tyre: "S"');
    expect(src).not.toContain('pitStops: 0');
    expect(src).toContain('/v1/drivers?session_key=');
    expect(src).toContain('/v1/stints?session_key=');
    expect(src).toContain('/v1/pit?session_key=');
    expect(src).toContain('/v1/race_control?session_key=');
  });

  it('GET /api/live/telemetry standby returns flagStatus: null and empty drivers', async () => {
    const req = new NextRequest('http://localhost:3000/api/live/telemetry?circuit=spa');
    const res = await telemetryGET(req);
    const data = await res.json();
    expect(data.isLive).toBe(false);
    expect(data.drivers).toEqual([]);
    expect(data.flagStatus).toBeNull();
  });

  it('GET /api/weather rejects missing or invalid coordinates with 400 (no Baku fallback)', async () => {
    const missing = await weatherGET(new NextRequest('http://localhost:3000/api/weather'));
    expect(missing.status).toBe(400);

    const invalid = await weatherGET(new NextRequest('http://localhost:3000/api/weather?lat=abc&lon=200'));
    expect(invalid.status).toBe(400);

    const src = fs.readFileSync(path.join(root, 'app/api/weather/route.ts'), 'utf8');
    expect(src).not.toContain('40.3725');
    expect(src).not.toContain('49.8533');
  });

  it('POST /api/auth/login returns 400 on malformed JSON body (not 500)', async () => {
    const req = new Request('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid json',
    });
    const res = await loginPOST(req);
    expect(res.status).toBe(400);
  });

  it('app/api/auth/register/route.ts never falls back to issuing a local JWT on Supabase failure', () => {
    const src = fs.readFileSync(path.join(root, 'app/api/auth/register/route.ts'), 'utf8');
    expect(src).not.toContain('Fall back to issuing local session token');
    expect(src).toContain('status: 503');
    expect(src).toContain('status: 502');
  });

  it('GET & PATCH /api/profile reject unauthenticated and forged JWT requests with 401', async () => {
    const gAnon = await profileGET(new Request('http://localhost:3000/api/profile'));
    expect(gAnon.status).toBe(401);

    const gForged = await profileGET(new Request('http://localhost:3000/api/profile', {
      headers: { Cookie: 'paddock_auth_token=forged.jwt.token' },
    }));
    expect(gForged.status).toBe(401);

    const pAnon = await profilePATCH(new Request('http://localhost:3000/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ full_name: 'Test' }),
    }));
    expect(pAnon.status).toBe(401);
  });

  it('account deletion supports UUID lookup and paginated listUsers (>50 users)', () => {
    const src = fs.readFileSync(path.join(root, 'app/api/account/route.ts'), 'utf8');
    expect(src).toContain('getUserById');
    expect(src).toContain('listUsers({ page, perPage })');
  });

  it('AuthContext gates dev auto-login via env var and preserves unrelated localStorage keys on logout', () => {
    const src = fs.readFileSync(path.join(root, 'app/contexts/AuthContext.tsx'), 'utf8');
    expect(src).toContain('NEXT_PUBLIC_ENABLE_DEV_AUTH_BYPASS');
    expect(src).not.toContain('localStorage.clear()');
  });
});
