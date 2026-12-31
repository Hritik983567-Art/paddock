// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — MODULE 4.7: RACE CONTROL EVENT TIMELINE
// Chronological stream of flags, SC, VSC, pit events & stewards' directives
// ==============================================================================

'use client';

import React from 'react';
import { RaceControlEvent } from '../../lib/liveTelemetryService';

interface LiveEventTimelineProps {
  events: RaceControlEvent[];
}

export const LiveEventTimeline: React.FC<LiveEventTimelineProps> = ({ events }) => {
  const sortedEvents = [...events].reverse();

  const getEventBadge = (category: string, flag: string) => {
    const f = flag?.toUpperCase() || '';
    if (f.includes('RED')) {
      return <span className="px-2 py-0.5 rounded bg-red-600 text-white font-black text-[10px]">RED FLAG</span>;
    }
    if (f.includes('SAFETY') || f.includes('SC')) {
      return <span className="px-2 py-0.5 rounded bg-orange-500 text-white font-black text-[10px]">SAFETY CAR</span>;
    }
    if (f.includes('VSC')) {
      return <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black text-[10px]">VSC</span>;
    }
    if (f.includes('YELLOW')) {
      return <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-black text-[10px]">YELLOW</span>;
    }
    if (f.includes('PURPLE') || category === 'FastestLap') {
      return <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-black text-[10px]">FASTEST LAP</span>;
    }
    return <span className="px-2 py-0.5 rounded bg-emerald-500 text-slate-950 font-black text-[10px]">TRACK GREEN</span>;
  };

  return (
    <div className="bg-[#070A10] border-2 border-slate-800 rounded-2xl p-4 sm:p-5 mb-5 shadow-2xl relative overflow-hidden font-mono">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-lg">📢</span>
          <div>
            <h2 className="text-sm font-black text-white uppercase tracking-wider font-display">
              RACE CONTROL &amp; INCIDENT TIMELINE
            </h2>
            <p className="text-[10px] text-slate-400">
              Official FIA stewards directives, flag transitions, safety car deployments &amp; incident logs.
            </p>
          </div>
        </div>

        <span className="px-2.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 text-[10px] font-bold">
          {events.length} DIRECTIVES RECORDED
        </span>
      </div>

      {/* Chronological Message Stream */}
      <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
        {sortedEvents.length === 0 && (
          <div className="p-8 text-center rounded-xl border border-slate-800 bg-[#0D121F] text-xs text-slate-400">
            No FIA race control directives recorded. Messages stream during active official sessions.
          </div>
        )}
        {sortedEvents.map(evt => (
          <div
            key={evt.id}
            className="p-3 bg-[#0D121F] rounded-xl border border-slate-800 flex items-start justify-between gap-3 hover:border-slate-700 transition-colors"
          >
            <div className="flex items-start gap-2.5">
              <span className="text-sm mt-0.5">
                {evt.flag === 'GREEN' ? '🟢' : evt.flag === 'RED' ? '🔴' : evt.flag === 'PURPLE' ? '🟣' : '🟡'}
              </span>
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  {getEventBadge(evt.category, evt.flag)}
                  {evt.lap && (
                    <span className="text-[10px] font-black text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800">
                      LAP {evt.lap}
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold text-white leading-relaxed">
                  {evt.message}
                </p>
              </div>
            </div>

            <div className="text-[10px] text-slate-500 font-mono shrink-0 whitespace-nowrap">
              {evt.timestamp}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
