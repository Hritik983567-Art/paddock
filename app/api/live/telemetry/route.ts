import { NextRequest, NextResponse } from 'next/server';

interface LiveDriverPayload {
  driverId: string;
  code: string;
  name: string;
  number: string;
  teamId: string;
  teamName: string;
  position: number;
  gapToLeader: number;
  intervalToAhead: number;
  lastLapTime: string;
  bestLapTime: string;
  isFastestSector: boolean;
  isFastestLap?: boolean;
  sector1?: { value: string; isPersonalFastest?: boolean; isOverallFastest?: boolean };
  sector2?: { value: string; isPersonalFastest?: boolean; isOverallFastest?: boolean };
  sector3?: { value: string; isPersonalFastest?: boolean; isOverallFastest?: boolean };
  speedTrap: number;
  tyre: 'S' | 'M' | 'H' | 'I' | 'W';
  tyreAge: number;
  status: 'RACING' | 'IN PIT' | 'OUT' | 'RETIRED';
  pitStops: number;
}

// 2026 Championship Driver Roster metadata for authentic live session mapping
interface DriverRosterEntry {
  driverId: string;
  code: string;
  name: string;
  number: string;
  teamId: string;
  teamName: string;
}

const OFFICIAL_2026_DRIVER_ROSTER: DriverRosterEntry[] = [
  { driverId: 'norris', code: 'NOR', name: 'Lando Norris', number: '4', teamId: 'mclaren', teamName: 'McLaren' },
  { driverId: 'verstappen', code: 'VER', name: 'Max Verstappen', number: '1', teamId: 'red_bull', teamName: 'Red Bull Racing' },
  { driverId: 'leclerc', code: 'LEC', name: 'Charles Leclerc', number: '16', teamId: 'ferrari', teamName: 'Ferrari' },
  { driverId: 'piastri', code: 'PIA', name: 'Oscar Piastri', number: '81', teamId: 'mclaren', teamName: 'McLaren' },
  { driverId: 'hamilton', code: 'HAM', name: 'Lewis Hamilton', number: '44', teamId: 'ferrari', teamName: 'Ferrari' },
  { driverId: 'russell', code: 'RUS', name: 'George Russell', number: '63', teamId: 'mercedes', teamName: 'Mercedes' },
  { driverId: 'antonelli', code: 'ANT', name: 'Andrea Kimi Antonelli', number: '12', teamId: 'mercedes', teamName: 'Mercedes' },
  { driverId: 'sainz', code: 'SAI', name: 'Carlos Sainz', number: '55', teamId: 'williams', teamName: 'Williams' },
  { driverId: 'albon', code: 'ALB', name: 'Alexander Albon', number: '23', teamId: 'williams', teamName: 'Williams' },
  { driverId: 'alonso', code: 'ALO', name: 'Fernando Alonso', number: '14', teamId: 'aston_martin', teamName: 'Aston Martin' },
  { driverId: 'stroll', code: 'STR', name: 'Lance Stroll', number: '18', teamId: 'aston_martin', teamName: 'Aston Martin' },
  { driverId: 'gasly', code: 'GAS', name: 'Pierre Gasly', number: '10', teamId: 'alpine', teamName: 'Alpine' },
  { driverId: 'doohan', code: 'DOO', name: 'Jack Doohan', number: '7', teamId: 'alpine', teamName: 'Alpine' },
  { driverId: 'tsunoda', code: 'TSU', name: 'Yuki Tsunoda', number: '22', teamId: 'rb', teamName: 'Racing Bulls' },
  { driverId: 'hadjar', code: 'HAD', name: 'Isack Hadjar', number: '6', teamId: 'rb', teamName: 'Racing Bulls' },
  { driverId: 'lawson', code: 'LAW', name: 'Liam Lawson', number: '30', teamId: 'red_bull', teamName: 'Red Bull Racing' },
  { driverId: 'hulkenberg', code: 'HUL', name: 'Nico Hülkenberg', number: '27', teamId: 'sauber', teamName: 'Sauber' },
  { driverId: 'bortoleto', code: 'BOR', name: 'Gabriel Bortoleto', number: '5', teamId: 'sauber', teamName: 'Sauber' },
  { driverId: 'bearman', code: 'BEA', name: 'Oliver Bearman', number: '87', teamId: 'haas', teamName: 'Haas F1 Team' },
  { driverId: 'ocon', code: 'OCO', name: 'Esteban Ocon', number: '31', teamId: 'haas', teamName: 'Haas F1 Team' }
];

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
    const trackStatus: 'GREEN' | 'YELLOW' | 'SAFETY CAR' | 'RED FLAG' = 'GREEN';

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      // Probe OpenF1 latest session
      const sessRes = await fetch('https://api.openf1.org/v1/sessions?session_key=latest', {
        signal: controller.signal,
        headers: { 'Accept': 'application/json' }
      });

      if (sessRes.ok) {
        const sessList = await sessRes.json();
        const activeSess = sessList[0];

        if (activeSess && activeSess.session_key) {
          const sessionKey = activeSess.session_key;

          const sessionStart = activeSess.date_start ? new Date(activeSess.date_start).getTime() : 0;
          const sessionEnd = activeSess.date_end 
            ? new Date(activeSess.date_end).getTime() 
            : (sessionStart > 0 ? sessionStart + 3 * 3600 * 1000 : 0);
          const nowMs = Date.now();
          const isSessionOngoing = sessionStart > 0 && nowMs >= (sessionStart - 30 * 60 * 1000) && nowMs <= (sessionEnd + 60 * 60 * 1000);

          const [posRes, weaRes, lapsRes, intRes] = await Promise.all([
            isSessionOngoing 
              ? fetch(`https://api.openf1.org/v1/position?session_key=${sessionKey}`, { signal: controller.signal })
              : Promise.resolve({ ok: false, json: async () => [] } as any),
            isSessionOngoing
              ? fetch(`https://api.openf1.org/v1/weather?session_key=${sessionKey}`, { signal: controller.signal })
              : Promise.resolve({ ok: false, json: async () => [] } as any),
            isSessionOngoing
              ? fetch(`https://api.openf1.org/v1/laps?session_key=${sessionKey}`, { signal: controller.signal })
              : Promise.resolve({ ok: false, json: async () => [] } as any),
            isSessionOngoing
              ? fetch(`https://api.openf1.org/v1/intervals?session_key=${sessionKey}`, { signal: controller.signal })
              : Promise.resolve({ ok: false, json: async () => [] } as any)
          ]);

          if (weaRes.ok) {
            const weaList = await weaRes.json();
            const latestWeather = weaList[weaList.length - 1];
            if (latestWeather) {
              weatherData = {
                airTemp: latestWeather.air_temperature ? String(Math.round(latestWeather.air_temperature)) : undefined,
                trackTemp: latestWeather.track_temperature ? String(Math.round(latestWeather.track_temperature)) : undefined,
                humidity: latestWeather.humidity ? `${Math.round(latestWeather.humidity)}%` : undefined,
                windSpeed: latestWeather.wind_speed ? String(Math.round(latestWeather.wind_speed * 3.6)) : undefined,
                rainfall: latestWeather.rainfall ? '1' : '0'
              };
            }
          }

          if (isSessionOngoing && posRes.ok) {
            const posList = await posRes.json();
            const lapsList = lapsRes.ok ? await lapsRes.json() : [];
            const intervalsList = intRes.ok ? await intRes.json() : [];

            if (Array.isArray(posList) && posList.length > 0) {
              const latestByDriver = new Map<number, any>();
              posList.forEach((p: any) => {
                latestByDriver.set(p.driver_number, p);
              });

              // Index laps by driver
              const lapsByDriver = new Map<number, any[]>();
              if (Array.isArray(lapsList)) {
                lapsList.forEach((lap: any) => {
                  const arr = lapsByDriver.get(lap.driver_number) || [];
                  arr.push(lap);
                  lapsByDriver.set(lap.driver_number, arr);
                });
              }

              // Index latest intervals by driver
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
                    const dNum = p.driver_number;
                    const matchedMeta = OFFICIAL_2026_DRIVER_ROSTER.find(d => d.number === String(dNum)) || {
                      driverId: `driver_${dNum}`,
                      code: `CAR${dNum}`,
                      name: `Driver #${dNum}`,
                      number: String(dNum),
                      teamId: 'unknown',
                      teamName: 'F1 Team'
                    };

                    const driverLaps = lapsByDriver.get(dNum) || [];
                    const lastLap = driverLaps.length > 0 ? driverLaps[driverLaps.length - 1] : null;
                    const validLapTimes = driverLaps
                      .map((l: any) => l.lap_duration)
                      .filter((d: any) => typeof d === 'number' && d > 0);
                    const bestLapDuration = validLapTimes.length > 0 ? Math.min(...validLapTimes) : null;

                    const intervalInfo = intervalByDriver.get(dNum);
                    const gapToLeader = typeof intervalInfo?.gap_to_leader === 'number' ? intervalInfo.gap_to_leader : 0;
                    const intervalToAhead = typeof intervalInfo?.interval === 'number' ? intervalInfo.interval : 0;

                    const s1 = lastLap?.duration_sector_1 ? String(lastLap.duration_sector_1.toFixed(3)) : undefined;
                    const s2 = lastLap?.duration_sector_2 ? String(lastLap.duration_sector_2.toFixed(3)) : undefined;
                    const s3 = lastLap?.duration_sector_3 ? String(lastLap.duration_sector_3.toFixed(3)) : undefined;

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
                      speedTrap: lastLap?.st_speed ? Math.round(lastLap.st_speed) : 0,
                      tyre: 'S' as const,
                      tyreAge: driverLaps.length,
                      status: lastLap?.is_pit_out_lap ? ('OUT' as const) : ('RACING' as const),
                      pitStops: 0
                    };
                  });
              }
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
      flagStatus: 'GREEN',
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
      flagStatus: 'GREEN',
      weather: null,
      drivers: []
    };

    return NextResponse.json(errorPayload, { status: 503 });
  }
}
