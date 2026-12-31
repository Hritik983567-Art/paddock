'use client';

import React, { useState, useEffect } from 'react';
import { fetchAllPaged, API_BASE } from '../utils/api';
import { Skeleton, SkeletonStat, SkeletonStandingsTable } from '../components/ui/Skeleton';

interface Circuit {
  circuitId: string;
  circuitName: string;
  Location: {
    country: string;
  };
}

interface DriverIndex {
  driverId: string;
  name: string;
}

interface DriverSummary {
  starts: number;
  wins: number;
  podiums: number;
  poles: number;
  points: number;
  best: number | null;
  byYear: Record<string, { position: string; team: string }>;
}

export default function ComparePage() {
  const [circuits, setCircuits] = useState<Circuit[]>([]);
  const [driversList, setDriversList] = useState<DriverIndex[]>([]);
  const [driverIndexByName, setDriverIndexByName] = useState<Record<string, string>>({});
  
  const [circuitId, setCircuitId] = useState('');
  const [driverAName, setDriverAName] = useState('');
  const [driverBName, setDriverBName] = useState('');
  
  const [loadingIndex, setLoadingIndex] = useState(true);
  const [indexError, setIndexError] = useState('');
  
  const [loadingCompare, setLoadingCompare] = useState(false);
  const [compareError, setCompareError] = useState('');
  const [compareResults, setCompareResults] = useState<{
    nameA: string;
    nameB: string;
    sumA: DriverSummary;
    sumB: DriverSummary;
    years: string[];
  } | null>(null);

  // Load circuits and drivers lists once on mount
  useEffect(() => {
    async function loadInitialData() {
      setLoadingIndex(true);
      setIndexError('');
      try {
        const circs = (await fetchAllPaged(`${API_BASE}/circuits.json`, 'CircuitTable', 'Circuits')) as Circuit[];
        circs.sort((a, b) => a.circuitName.localeCompare(b.circuitName));
        setCircuits(circs);

        const drivers = (await fetchAllPaged(`${API_BASE}/drivers.json`, 'DriverTable', 'Drivers')) as Array<{ givenName: string; familyName: string; driverId: string }>;
        const mapping: Record<string, string> = {};
        const indexList = drivers.map(d => {
          const fullName = `${d.givenName} ${d.familyName}`;
          mapping[fullName.toLowerCase()] = d.driverId;
          return { driverId: d.driverId, name: fullName };
        });
        setDriversList(indexList);
        setDriverIndexByName(mapping);
      } catch (e: unknown) {
        const err = e as Error;
        setIndexError(err.message || 'Failed to load driver/circuit index.');
      } finally {
        setLoadingIndex(false);
      }
    }
    loadInitialData();
  }, []);

  const runCompare = async () => {
    setCompareError('');
    setCompareResults(null);

    if (!circuitId) {
      setCompareError('Pick a circuit first.');
      return;
    }

    const idA = driverIndexByName[driverAName.trim().toLowerCase()];
    const idB = driverIndexByName[driverBName.trim().toLowerCase()];

    if (!idA || !idB) {
      setCompareError(`Couldn't match "${!idA ? driverAName : driverBName}" to a driver — pick a name from the suggestions as you type.`);
      return;
    }

    setLoadingCompare(true);

    try {
      const [resA, qA, resB, qB] = await Promise.all([
        fetchAllPaged(`${API_BASE}/circuits/${circuitId}/drivers/${idA}/results.json`, 'RaceTable', 'Races'),
        fetchAllPaged(`${API_BASE}/circuits/${circuitId}/drivers/${idA}/qualifying.json`, 'RaceTable', 'Races').catch(() => []),
        fetchAllPaged(`${API_BASE}/circuits/${circuitId}/drivers/${idB}/results.json`, 'RaceTable', 'Races'),
        fetchAllPaged(`${API_BASE}/circuits/${circuitId}/drivers/${idB}/qualifying.json`, 'RaceTable', 'Races').catch(() => [])
      ]);

      if (resA.length === 0 && resB.length === 0) {
        setCompareError('Neither driver has raced at this circuit on record.');
        setLoadingCompare(false);
        return;
      }

      const summarize = (races: Record<string, unknown>[], qualiRaces: Record<string, unknown>[]): DriverSummary => {
        let wins = 0, podiums = 0, points = 0;
        const positions: number[] = [];
        const byYear: Record<string, { position: string; team: string }> = {};

        races.forEach(r => {
          const raceObj = r as { season: string; Results?: Array<{ position: string; points: string; positionText?: string; Constructor: { name: string } }> };
          const res = raceObj.Results?.[0];
          if (!res) return;
          const pos = parseInt(res.position);
          if (!isNaN(pos)) {
            positions.push(pos);
            if (pos === 1) wins++;
            if (pos <= 3) podiums++;
          }
          points += parseFloat(res.points) || 0;
          byYear[raceObj.season] = { position: res.positionText || res.position, team: res.Constructor.name };
        });

        let poles = 0;
        qualiRaces.forEach(r => {
          const qObj = r as { QualifyingResults?: Array<{ position: string }> };
          if (qObj.QualifyingResults && qObj.QualifyingResults[0] && qObj.QualifyingResults[0].position === '1') {
            poles++;
          }
        });

        const best = positions.length ? Math.min(...positions) : null;
        return { starts: races.length, wins, podiums, poles, points, best, byYear };
      };

      const sumA = summarize(resA as Record<string, unknown>[], qA as Record<string, unknown>[]);
      const sumB = summarize(resB as Record<string, unknown>[], qB as Record<string, unknown>[]);
      
      const years = Array.from(new Set([...Object.keys(sumA.byYear), ...Object.keys(sumB.byYear)]))
        .sort((a, b) => parseInt(b) - parseInt(a));

      setCompareResults({
        nameA: driverAName,
        nameB: driverBName,
        sumA,
        sumB,
        years
      });
    } catch (e: unknown) {
      const err = e as Error;
      setCompareError(err.message || 'Couldn\'t build comparison data.');
    } finally {
      setLoadingCompare(false);
    }
  };

  return (
    <section className="view" id="view-compare">
      <div className="panel">
        <div className="mb-5 pb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="flex items-center gap-1">
              <span className="text-[#E10600] font-black tracking-tighter text-xs select-none">///</span>
              <span className="text-[11px] font-display tracking-widest text-[#E10600] font-black uppercase">
                CIRCUIT SPECIALIST
              </span>
            </span>
            <span className="text-slate-700 font-sans text-xs">•</span>
            <span className="text-[11px] font-display text-slate-400 font-semibold uppercase tracking-wider">
              HISTORIC HEAD-TO-HEAD
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display tracking-tight f1-text-gradient uppercase">
            CIRCUIT SPECIALIST
          </h1>
          <p className="text-xs font-sans text-slate-400 mt-1 max-w-xl leading-relaxed">
            Pick a circuit and any two drivers from F1 history — inspect their complete record at that track, any era, side by side.
          </p>
        </div>
        
        {loadingIndex ? (
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <Skeleton className="h-10 md:col-span-2" />
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
            </div>
            <SkeletonStandingsTable rows={5} />
          </div>
        ) : indexError ? (
          <div className="err">{indexError}</div>
        ) : (
          <>
            <div className="compare-picks">
              <div className="pick" style={{ flex: 1, minWidth: '220px' }}>
                <label className="small">Circuit</label>
                <select value={circuitId} onChange={(e) => setCircuitId(e.target.value)}>
                  <option value="">Select a circuit…</option>
                  {circuits.map(c => (
                    <option key={c.circuitId} value={c.circuitId}>{c.circuitName} — {c.Location.country}</option>
                  ))}
                </select>
              </div>
              <div className="pick">
                <label className="small">Driver A</label>
                <input 
                  list="circDriverListA" 
                  value={driverAName}
                  onChange={(e) => setDriverAName(e.target.value)}
                  placeholder="Type a name…" 
                  autoComplete="off" 
                />
                <datalist id="circDriverListA">
                  {driversList.map(d => (
                    <option key={d.driverId} value={d.name} />
                  ))}
                </datalist>
              </div>
              <div className="pick">
                <label className="small">Driver B</label>
                <input 
                  list="circDriverListB" 
                  value={driverBName}
                  onChange={(e) => setDriverBName(e.target.value)}
                  placeholder="Type a name…" 
                  autoComplete="off" 
                />
                <datalist id="circDriverListB">
                  {driversList.map(d => (
                    <option key={d.driverId} value={d.name} />
                  ))}
                </datalist>
              </div>
              <div className="pick" style={{ justifyContent: 'flex-end' }}>
                <label className="small">&nbsp;</label>
                <button className="btn primary" onClick={runCompare}>Compare</button>
              </div>
            </div>

            {loadingCompare && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                {[0, 1].map((i) => (
                  <div key={i} className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 space-y-3">
                    <Skeleton className="h-5 w-40" />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      <SkeletonStat />
                      <SkeletonStat />
                      <SkeletonStat />
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {compareError && (
              <div className="err" style={{ marginBottom: '16px' }}>{compareError}</div>
            )}

            {compareResults && (
              <div id="circBody">
                <div className="circ-cols">
                  <div className="circ-card">
                    <h3>{compareResults.nameA}</h3>
                    <div className="stat-grid">
                      <div className="stat-box">
                        <div className="k">Starts</div>
                        <div className="v">{compareResults.sumA.starts}</div>
                      </div>
                      <div className="stat-box">
                        <div className="k">Wins</div>
                        <div className="v" style={{ color: 'var(--amber)' }}>{compareResults.sumA.wins}</div>
                      </div>
                      <div className="stat-box">
                        <div className="k">Podiums</div>
                        <div className="v" style={{ color: 'var(--cyan)' }}>{compareResults.sumA.podiums}</div>
                      </div>
                      <div className="stat-box">
                        <div className="k">Poles</div>
                        <div className="v" style={{ color: 'var(--purple)' }}>{compareResults.sumA.poles}</div>
                      </div>
                      <div className="stat-box">
                        <div className="k">Points</div>
                        <div className="v">{compareResults.sumA.points.toFixed(0)}</div>
                      </div>
                      <div className="stat-box">
                        <div className="k">Best finish</div>
                        <div className="v">{compareResults.sumA.best ?? '—'}</div>
                      </div>
                    </div>
                  </div>

                  <div className="circ-card">
                    <h3>{compareResults.nameB}</h3>
                    <div className="stat-grid">
                      <div className="stat-box">
                        <div className="k">Starts</div>
                        <div className="v">{compareResults.sumB.starts}</div>
                      </div>
                      <div className="stat-box">
                        <div className="k">Wins</div>
                        <div className="v" style={{ color: 'var(--amber)' }}>{compareResults.sumB.wins}</div>
                      </div>
                      <div className="stat-box">
                        <div className="k">Podiums</div>
                        <div className="v" style={{ color: 'var(--cyan)' }}>{compareResults.sumB.podiums}</div>
                      </div>
                      <div className="stat-box">
                        <div className="k">Poles</div>
                        <div className="v" style={{ color: 'var(--purple)' }}>{compareResults.sumB.poles}</div>
                      </div>
                      <div className="stat-box">
                        <div className="k">Points</div>
                        <div className="v">{compareResults.sumB.points.toFixed(0)}</div>
                      </div>
                      <div className="stat-box">
                        <div className="k">Best finish</div>
                        <div className="v">{compareResults.sumB.best ?? '—'}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="circ-timeline">
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '15px', marginBottom: '6px' }}>Year by year</h3>
                  {compareResults.years.map(y => {
                    const ya = compareResults.sumA.byYear[y];
                    const yb = compareResults.sumB.byYear[y];
                    return (
                      <div key={y} className="circ-year-row">
                        <div className="yr">{y}</div>
                        <div>{ya ? `P${ya.position} — ${ya.team}` : '—'}</div>
                        <div>{yb ? `P${yb.position} — ${yb.team}` : '—'}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
        <div className="footnote">Figures come from every result and qualifying session on record for that driver at that specific circuit — across every year they raced there, whatever the era.</div>
      </div>
    </section>
  );
}
