import { NextRequest, NextResponse } from 'next/server';

interface LiveDriverPayload {
  driverId: string;
  code: string;
  name: string;
  number: string;
  teamId: string;
  teamName: string;
  position: number;
  gapToLeader: number | null;
  intervalToAhead: number | null;
  lastLapTime: string;
  bestLapTime: string;
  isFastestSector: boolean;
  isFastestLap?: boolean;
  sector1?: { value: string; isPersonalFastest?: boolean; isOverallFastest?: boolean };
  sector2?: { value: string; isPersonalFastest?: boolean; isOverallFastest?: boolean };
  sector3?: { value: string; isPersonalFastest?: boolean; isOverallFastest?: boolean };
  speedTrap: number | null;
  tyre: 'S' | 'M' | 'H' | 'I' | 'W' | null;
  tyreAge: number | null;
  status: 'RACING' | 'IN PIT' | 'OUT' | 'RETIRED';
  pitStops: number | null;
}

function normalizeTeamId(teamName?: string): string {
  if (!teamName) return 'unknown';
  const t = teamName.toLowerCase();
  if (t.includes('mclaren')) return 'mclaren';
  if (t.includes('ferrari')) return 'ferrari';
  if (t.includes('red bull racing') || (t.includes('red bull') && !t.includes('racing bulls'))) return 'red_bull';
  if (t.includes('mercedes')) return 'mercedes';
  if (t.includes('aston martin')) return 'aston_martin';
  if (t.includes('alpine')) return 'alpine';
  if (t.includes('williams')) return 'williams';
  if (t.includes('racing bulls') || t === 'rb' || t.includes('visa cash')) return 'rb';
  if (t.includes('haas')) return 'haas';
  if (t.includes('sauber') || t.includes('kick') || t.includes('audi')) return 'sauber';
  if (t.includes('cadillac')) return 'cadillac';
  return t.replace(/[^a-z0-9]+/g, '_');
}

function mapOpenF1Compound(raw?: string | null): 'S' | 'M' | 'H' | 'I' | 'W' | null {
  if (!raw) return null;
  const c = raw.toUpperCase();
  if (c.startsWith('SOFT')) return 'S';
  if (c.startsWith('MED')) return 'M';
  if (c.startsWith('HARD')) return 'H';
  if (c.startsWith('INTER')) return 'I';
  if (c.startsWith('WET')) return 'W';
  return null;
}

function resolveTrackStatus(raceControlEvents: any[]): 'GREEN' | 'YELLOW' | 'VSC' | 'SAFETY CAR' | 'RED FLAG' | 'CHEQUERED' | null {
  if (!Array.isArray(raceControlEvents) || raceControlEvents.length === 0) return null;
  for (let i = raceControlEvents.length - 1; i >= 0; i--) {
    const evt = raceControlEvents[i];
    const flag = String(evt?.flag || '').toUpperCase();
    const msg = String(evt?.message || '').toUpperCase();
    const cat = String(evt?.category || '').toUpperCase();
    if (flag === 'RED' || msg.includes('RED FLAG')) return 'RED FLAG';
    if (flag === 'CHEQUERED' || msg.includes('CHEQUERED FLAG')) return 'CHEQUERED';
    if (cat === 'SAFETYCAR' || msg.includes('VIRTUAL SAFETY CAR') || msg.includes('VSC')) {
      return msg.includes('VIRTUAL') || msg.includes('VSC') ? 'VSC' : 'SAFETY CAR';
    }
    if (flag === 'YELLOW' || flag === 'DOUBLE YELLOW') return 'YELLOW';
    if (flag === 'GREEN' || flag === 'CLEAR' || msg.includes('TRACK CLEAR')) return 'GREEN';
  }
  return null;
}

function formatSecondsToLapTime(secs: number | null | undefined): string {
  if (secs === null || secs === undefined || isNaN(secs) || secs <= 0) return '—';
  const mins = Math.floor(secs / 60);
  const remainder = (secs % 60).toFixed(3);
  return `${mins}:${remainder.padStart(6, '0')}`;
}

interface CacheEntry {
  data: any;
  status: number;
  timestamp: number;
}

const telemetryCache: Record<string, CacheEntry> = {};
const CACHE_TTL_MS = 3000;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const circuit = searchParams.get('circuit') || 'interlagos';

    const cacheKey = circuit;
    const cached = telemetryCache[cacheKey];
    if (cached && (Date.now() - cached.timestamp < CACHE_TTL_MS)) {
      return NextResponse.json(cached.data, {
        status: cached.status,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
          'Content-Type': 'application/json'
        }
      });
    }

    // 1. Attempt to fetch real-time session from OpenF1 public live endpoints
    let openf1Drivers: LiveDriverPayload[] | null = null;
    let weatherData: any = null;
    let trackStatus: 'GREEN' | 'YELLOW' | 'VSC' | 'SAFETY CAR' | 'RED FLAG' | 'CHEQUERED' | null = null;
    let sessionMeta: { sessionKey: number; sessionName?: string; country?: string; circuitName?: string } | null = null;
    const missingSources: string[] = [];

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      // Probe OpenF1 latest session
      const sessRes = await fetch('https://api.openf1.org/v1/sessions?session_key=latest', {
        signal: controller.signal,
        headers: { 'Accept': 'application/json' }
      });

      if (sessRes.ok) {
        const sessList = await sessRes.json();
        const activeSess = sessList?.[0];

        if (activeSess && activeSess.session_key) {
          const sessionKey = activeSess.session_key;
          sessionMeta = {
            sessionKey,
            sessionName: activeSess.session_name,
            country: activeSess.country_name,
            circuitName: activeSess.circuit_short_name,
          };

          const sessionStart = activeSess.date_start ? new Date(activeSess.date_start).getTime() : 0;
          const sessionEnd = activeSess.date_end
            ? new Date(activeSess.date_end).getTime()
            : (sessionStart > 0 ? sessionStart + 3 * 3600 * 1000 : 0);
          const nowMs = Date.now();
          const isSessionOngoing = sessionStart > 0 && nowMs >= (sessionStart - 30 * 60 * 1000) && nowMs <= (sessionEnd + 60 * 60 * 1000);

          if (isSessionOngoing) {
            const safeFetch = (url: string) =>
              fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } })
                .catch(() => ({ ok: false, json: async () => null } as Response));

            const [posRes, weaRes, lapsRes, intRes, drvRes, stintsRes, pitRes, rcRes] = await Promise.all([
              safeFetch(`https://api.openf1.org/v1/position?session_key=${sessionKey}`),
              safeFetch(`https://api.openf1.org/v1/weather?session_key=${sessionKey}`),
              safeFetch(`https://api.openf1.org/v1/laps?session_key=${sessionKey}`),
              safeFetch(`https://api.openf1.org/v1/intervals?session_key=${sessionKey}`),
              safeFetch(`https://api.openf1.org/v1/drivers?session_key=${sessionKey}`),
              safeFetch(`https://api.openf1.org/v1/stints?session_key=${sessionKey}`),
              safeFetch(`https://api.openf1.org/v1/pit?session_key=${sessionKey}`),
              safeFetch(`https://api.openf1.org/v1/race_control?session_key=${sessionKey}`),
            ]);

            if (weaRes.ok) {
              const weaList = await weaRes.json();
              const latestWeather = Array.isArray(weaList) ? weaList[weaList.length - 1] : null;
              if (latestWeather) {
                weatherData = {
                  airTemp: latestWeather.air_temperature !== undefined ? String(Math.round(latestWeather.air_temperature)) : null,
                  trackTemp: latestWeather.track_temperature !== undefined ? String(Math.round(latestWeather.track_temperature)) : null,
                  humidity: latestWeather.humidity !== undefined ? `${Math.round(latestWeather.humidity)}%` : null,
                  windSpeed: latestWeather.wind_speed !== undefined ? String(Math.round(latestWeather.wind_speed * 3.6)) : null,
                  rainfall: latestWeather.rainfall !== undefined ? String(latestWeather.rainfall) : null
                };
              }
            } else {
              missingSources.push('weather');
            }

            if (rcRes.ok) {
              const rcList = await rcRes.json();
              trackStatus = resolveTrackStatus(rcList);
            } else {
              missingSources.push('race_control');
            }

            const driverRosterMap = new Map<number, { driverId: string; code: string; name: string; number: string; teamId: string; teamName: string }>();
            if (drvRes.ok) {
              const drvList = await drvRes.json();
              if (Array.isArray(drvList)) {
                drvList.forEach((d: any) => {
                  const num = Number(d.driver_number);
                  if (!Number.isFinite(num)) return;
                  const fullName = d.full_name || d.broadcast_name || `Driver #${num}`;
                  const teamName = d.team_name || 'Unknown Team';
                  driverRosterMap.set(num, {
                    driverId: (d.last_name || String(num)).toLowerCase().replace(/[^a-z0-9]+/g, '_'),
                    code: d.name_acronym || `CAR${num}`,
                    name: fullName,
                    number: String(num),
                    teamId: normalizeTeamId(teamName),
                    teamName,
                  });
                });
              }
            } else {
              missingSources.push('drivers');
            }

            const stintsAvailable = stintsRes.ok;
            const latestStintByDriver = new Map<number, any>();
            if (stintsAvailable) {
              const stintsList = await stintsRes.json();
              if (Array.isArray(stintsList)) {
                stintsList.forEach((st: any) => {
                  const num = Number(st.driver_number);
                  const existing = latestStintByDriver.get(num);
                  if (!existing || (st.stint_number ?? 0) >= (existing.stint_number ?? 0)) {
                    latestStintByDriver.set(num, st);
                  }
                });
              }
            } else {
              missingSources.push('stints');
            }

            const pitAvailable = pitRes.ok;
            const pitCountByDriver = new Map<number, number>();
            if (pitAvailable) {
              const pitList = await pitRes.json();
              if (Array.isArray(pitList)) {
                pitList.forEach((pit: any) => {
                  const num = Number(pit.driver_number);
                  pitCountByDriver.set(num, (pitCountByDriver.get(num) || 0) + 1);
                });
              }
            } else {
              missingSources.push('pit');
            }

            if (posRes.ok) {
              const posList = await posRes.json();
              const lapsList = lapsRes.ok ? await lapsRes.json() : [];
              const intervalsList = intRes.ok ? await intRes.json() : [];
              if (!lapsRes.ok) missingSources.push('laps');
              if (!intRes.ok) missingSources.push('intervals');

              if (Array.isArray(posList) && posList.length > 0) {
                const latestByDriver = new Map<number, any>();
                posList.forEach((p: any) => {
                  latestByDriver.set(p.driver_number, p);
                });

                const lapsByDriver = new Map<number, any[]>();
                if (Array.isArray(lapsList)) {
                  lapsList.forEach((lap: any) => {
                    const arr = lapsByDriver.get(lap.driver_number) || [];
                    arr.push(lap);
                    lapsByDriver.set(lap.driver_number, arr);
                  });
                }

                const intervalByDriver = new Map<number, any>();
                if (Array.isArray(intervalsList)) {
                  intervalsList.forEach((inv: any) => {
                    intervalByDriver.set(inv.driver_number, inv);
                  });
                }

                if (latestByDriver.size > 0) {
                  openf1Drivers = Array.from(latestByDriver.values())
                    .sort((a, b) => a.position - b.position)
                    .map((p: any) => {
                      const dNum = Number(p.driver_number);
                      const matchedMeta = driverRosterMap.get(dNum) || {
                        driverId: `driver_${dNum}`,
                        code: `CAR${dNum}`,
                        name: `Driver #${dNum}`,
                        number: String(dNum),
                        teamId: 'unknown',
                        teamName: 'Unavailable'
                      };

                      const driverLaps = lapsByDriver.get(dNum) || [];
                      const lastLap = driverLaps.length > 0 ? driverLaps[driverLaps.length - 1] : null;
                      const validLapTimes = driverLaps
                        .map((l: any) => l.lap_duration)
                        .filter((d: any) => typeof d === 'number' && d > 0);
                      const bestLapDuration = validLapTimes.length > 0 ? Math.min(...validLapTimes) : null;

                      const intervalInfo = intervalByDriver.get(dNum);
                      const gapToLeader = typeof intervalInfo?.gap_to_leader === 'number' ? intervalInfo.gap_to_leader : null;
                      const intervalToAhead = typeof intervalInfo?.interval === 'number' ? intervalInfo.interval : null;

                      const s1 = lastLap?.duration_sector_1 ? String(lastLap.duration_sector_1.toFixed(3)) : undefined;
                      const s2 = lastLap?.duration_sector_2 ? String(lastLap.duration_sector_2.toFixed(3)) : undefined;
                      const s3 = lastLap?.duration_sector_3 ? String(lastLap.duration_sector_3.toFixed(3)) : undefined;

                      const latestStint = latestStintByDriver.get(dNum);
                      const tyre = stintsAvailable ? mapOpenF1Compound(latestStint?.compound) : null;
                      let tyreAge: number | null = null;
                      if (stintsAvailable && latestStint) {
                        const baseAge = typeof latestStint.tyre_age_at_start === 'number' ? latestStint.tyre_age_at_start : 0;
                        const latestLapNum = typeof lastLap?.lap_number === 'number' ? lastLap.lap_number : null;
                        const stintStart = typeof latestStint.lap_start === 'number' ? latestStint.lap_start : null;
                        if (latestLapNum !== null && stintStart !== null && latestLapNum >= stintStart) {
                          tyreAge = baseAge + (latestLapNum - stintStart);
                        } else if (typeof latestStint.tyre_age_at_start === 'number') {
                          tyreAge = baseAge;
                        }
                      }

                      const pitStops = pitAvailable ? (pitCountByDriver.get(dNum) || 0) : null;

                      return {
                        driverId: matchedMeta.driverId,
                        code: matchedMeta.code,
                        name: matchedMeta.name,
                        number: matchedMeta.number,
                        teamId: matchedMeta.teamId,
                        teamName: matchedMeta.teamName,
                        position: p.position,
                        gapToLeader,
                        intervalToAhead,
                        lastLapTime: formatSecondsToLapTime(lastLap?.lap_duration),
                        bestLapTime: formatSecondsToLapTime(bestLapDuration),
                        isFastestSector: false,
                        sector1: s1 ? { value: s1 } : undefined,
                        sector2: s2 ? { value: s2 } : undefined,
                        sector3: s3 ? { value: s3 } : undefined,
                        speedTrap: lastLap?.st_speed ? Math.round(lastLap.st_speed) : null,
                        tyre,
                        tyreAge,
                        status: lastLap?.is_pit_out_lap ? ('OUT' as const) : ('RACING' as const),
                        pitStops
                      };
                    });
                }
              }
            } else {
              missingSources.push('position');
            }
          }
        }
      }
      clearTimeout(timeoutId);
    } catch {
      // Upstream feed is offline or outside active broadcast
    }

    // 2. If authentic upstream feed returned real live drivers, serve it directly
    if (openf1Drivers && openf1Drivers.length > 0) {
      const livePayload = {
        status: 'LIVE',
        isLive: true,
        circuitId: circuit,
        source: 'OPENF1_LIVE_FEED',
        session: sessionMeta,
        missingSources,
        updatedAt: new Date().toISOString(),
        flagStatus: trackStatus,
        weather: weatherData,
        drivers: openf1Drivers
      };

      telemetryCache[cacheKey] = {
        data: livePayload,
        status: 200,
        timestamp: Date.now()
      };

      return NextResponse.json(livePayload, {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
          'Content-Type': 'application/json'
        }
      });
    }

    // 3. Official Standby Response — No fake/mock data when cars are not live on track
    const standbyPayload = {
      status: 'STANDBY',
      isLive: false,
      circuitId: circuit,
      source: 'STANDBY',
      message: 'Pit-wall telemetry standby. Real-time telemetry streams strictly during official live track action.',
      updatedAt: new Date().toISOString(),
      flagStatus: null,
      weather: weatherData || null,
      drivers: []
    };

    telemetryCache[cacheKey] = {
      data: standbyPayload,
      status: 200,
      timestamp: Date.now()
    };

    return NextResponse.json(standbyPayload, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
        'Content-Type': 'application/json'
      }
    });

  } catch (error: any) {
    const errorPayload = {
      status: 'ERROR',
      isLive: false,
      circuitId: 'unknown',
      source: 'ERROR',
      error: error?.message || 'Upstream live telemetry feed unavailable',
      message: 'Telemetry uplink error: unable to establish connection to upstream telemetry feed.',
      updatedAt: new Date().toISOString(),
      flagStatus: null,
      weather: null,
      drivers: []
    };

    return NextResponse.json(errorPayload, { status: 503 });
  }
}
