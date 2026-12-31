// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — MODULE 4.6: LIVE CAR TELEMETRY & COMPARISON
// Numerical gauges (Speed, RPM, Gear, Throttle, Brake, DRS) & dual comparison
// ==============================================================================

'use client';

import React, { useState } from 'react';
import { LiveDriver } from '../../lib/liveTelemetryService';
import { getTeamColor } from '../../utils/api';
import { ChartDrawReveal, InteractiveCard, ProgressRing, RollingCounter } from '../ui/Motion';

interface LiveCarTelemetryProps {
  drivers: LiveDriver[];
  selectedDriverNumber?: string;
  onSelectDriver: (driverNumber: string) => void;
}

export const LiveCarTelemetry: React.FC<LiveCarTelemetryProps> = ({
  drivers,
  selectedDriverNumber,
  onSelectDriver
}) => {
  const [comparisonDriverNumber, setComparisonDriverNumber] = useState<string>('4'); // Default NOR
  const [showDualComparison, setShowDualComparison] = useState<boolean>(true);

  const primaryDriver = drivers.find(d => d.number === selectedDriverNumber) || drivers[0] || null;
  const secondaryDriver = drivers.find(d => d.number === comparisonDriverNumber) || drivers[1] || null;

  const renderGauge = (label: string, value: number, max: number, unit: string, color: string) => {
    const pct = Math.min(100, Math.max(0, (value / max) * 100));

    return (
      <div className="p-3 bg-[#0D121F] rounded-xl border border-slate-800">
        <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold mb-1">
          <span>{label}</span>
          <span className="text-white font-mono">
            <RollingCounter value={value} suffix={unit ? ` ${unit}` : ''} durationMs={360} />
          </span>
        </div>
        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
          <div
            style={{ width: `${pct}%`, backgroundColor: color }}
            className="h-full rounded-full pk-progress-bar"
          />
        </div>
      </div>
    );
  };

  const renderDriverTelemetryCard = (driver: LiveDriver | null, role: 'PRIMARY' | 'COMPARISON', borderCol: string) => {
    if (!driver) return null;
    const t = driver.telemetry;
    if (!t) {
      return (
        <div className={`p-4 bg-[#0D121F] rounded-xl border-2 ${borderCol} flex-1 flex flex-col justify-center items-center text-center min-h-[200px]`}>
          <span className="text-xs font-black text-white uppercase font-display">{driver.name} (#{driver.number})</span>
          <p className="text-[11px] text-slate-400 mt-1 max-w-xs">
            Live car telemetry stream (speed, throttle, brake, gear, RPM, DRS) is unavailable for this driver outside an active telemetry channel.
          </p>
        </div>
      );
    }
    const teamColor = getTeamColor(driver.teamId);

    return (
      <InteractiveCard tilt spotlight maxTiltDeg={2.5} className={`p-4 bg-[#0D121F] rounded-xl border-2 ${borderCol} flex-1`}>
        {/* Driver identity */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <span style={{ backgroundColor: teamColor }} className="w-2 h-7 rounded-sm shrink-0" />
            <div>
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                role === 'PRIMARY' ? 'bg-cyan-950 text-cyan-400 border border-cyan-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
              }`}>
                {role === 'PRIMARY' ? 'DRIVER A (PRIMARY)' : 'DRIVER B (OVERLAY)'}
              </span>
              <h3 className="text-lg font-black text-white uppercase font-display mt-0.5">
                {driver.name} <span className="text-slate-500 font-mono text-sm">#{driver.number}</span>
              </h3>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-black text-white">P{driver.position}</span>
            <span className="text-[10px] text-slate-400 block">{driver.teamName}</span>
          </div>
        </div>

        {/* Big Speed & Gear Hero Gauge */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="p-3 bg-[#070A10] rounded-xl border border-slate-800 flex flex-col items-center justify-center gap-1">
            <ProgressRing
              value={t.speed}
              max={370}
              size={64}
              strokeWidth={4.5}
              color="#00F0FF"
              label={String(Math.round(t.speed))}
              sublabel="KM/H"
            />
          </div>
          <div className="p-3 bg-[#070A10] rounded-xl border border-slate-800 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-slate-400 uppercase font-bold block mb-0.5">CURRENT GEAR</span>
            <div className="text-2xl font-black text-amber-400 font-mono tracking-tight">
              <RollingCounter value={t.gear > 0 ? t.gear : null} prefix="G" fallback="N" durationMs={320} />
            </div>
          </div>
        </div>

        {/* Live Gauges: Throttle, Brake, RPM, DRS */}
        <ChartDrawReveal revisionKey={`${role}_${driver.number}`} className="space-y-2.5">
          {renderGauge('THROTTLE APPLICATION', t.throttle, 100, '%', '#10B981')}
          {renderGauge('BRAKE PRESSURE', t.brake, 100, '%', '#EF4444')}
          {renderGauge('ENGINE SPEED (RPM)', t.rpm, 13000, 'RPM', '#38BDF8')}

          {/* DRS State */}
          <div className="p-3 bg-[#070A10] rounded-xl border border-slate-800 flex items-center justify-between">
            <span className="text-[10px] text-slate-400 uppercase font-bold">DRS STATUS</span>
            <span className={`px-2.5 py-0.5 rounded text-xs font-black uppercase ${
              t.drs === 1
                ? 'bg-emerald-500 text-slate-950 font-black shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                : 'bg-slate-800 text-slate-500'
            }`}>
              {t.drs === 1 ? 'DRS OPEN 🟢' : 'DRS CLOSED ⚪'}
            </span>
          </div>
        </ChartDrawReveal>

        {/* Telemetry packet timestamp */}
        <div className="mt-3 pt-2 border-t border-slate-800 text-[9px] text-slate-500 text-right">
          SOURCE TIMESTAMP: {t.date || new Date().toISOString()}
        </div>
      </InteractiveCard>
    );
  };

  return (
    <div className="bg-[#070A10] border-2 border-slate-800 rounded-2xl p-4 sm:p-5 mb-5 shadow-2xl relative overflow-hidden font-mono">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-lg">📈</span>
          <div>
            <h2 className="text-sm font-black text-white uppercase tracking-wider font-display">
              LIVE CAR TELEMETRY &amp; COMPARISON GAUGES
            </h2>
            <p className="text-[10px] text-slate-400">
              Live ECU telemetry stream (Speed, Throttle, Brake, Gear, RPM, DRS). Real timestamps.
            </p>
          </div>
        </div>

        {/* Comparison toggle button */}
        <button
          type="button"
          onClick={() => setShowDualComparison(!showDualComparison)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
            showDualComparison
              ? 'bg-cyan-500 text-slate-950 font-black border-cyan-400 shadow-md'
              : 'bg-[#0D121F] text-slate-300 border-slate-700 hover:text-white'
          }`}
        >
          {showDualComparison ? '⚡ DUAL COMPARISON ACTIVE' : '➕ ENABLE DRIVER COMPARISON'}
        </button>
      </div>

      {/* Driver Selector Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Primary Driver Picker */}
        <div>
          <label className="block text-[10px] font-bold text-cyan-400 uppercase mb-1">
            SELECT PRIMARY DRIVER (CAR A)
          </label>
          <select
            value={primaryDriver?.number || ''}
            onChange={(e) => onSelectDriver(e.target.value)}
            className="w-full bg-[#0D121F] border border-cyan-500/50 rounded-lg p-2 text-xs font-bold text-white focus:outline-none focus:border-cyan-400"
          >
            {drivers.map(d => (
              <option key={`pa-${d.number}`} value={d.number}>
                P{d.position} &bull; #{d.number} {d.code} — {d.name} ({d.teamName})
              </option>
            ))}
          </select>
        </div>

        {/* Secondary Comparison Driver Picker */}
        {showDualComparison && (
          <div>
            <label className="block text-[10px] font-bold text-amber-400 uppercase mb-1">
              SELECT COMPARISON DRIVER (CAR B)
            </label>
            <select
              value={comparisonDriverNumber}
              onChange={(e) => setComparisonDriverNumber(e.target.value)}
              className="w-full bg-[#0D121F] border border-amber-500/50 rounded-lg p-2 text-xs font-bold text-white focus:outline-none focus:border-amber-400"
            >
              {drivers.map(d => (
                <option key={`pb-${d.number}`} value={d.number}>
                  P{d.position} &bull; #{d.number} {d.code} — {d.name} ({d.teamName})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Telemetry Visual Cards */}
      <div className="flex flex-col lg:flex-row gap-4">
        {renderDriverTelemetryCard(primaryDriver, 'PRIMARY', 'border-cyan-500/60')}
        {showDualComparison && renderDriverTelemetryCard(secondaryDriver, 'COMPARISON', 'border-amber-500/60')}
      </div>
    </div>
  );
};
