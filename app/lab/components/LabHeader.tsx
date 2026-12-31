'use client';

import React from 'react';
import Link from 'next/link';
import { QuestionId, QUESTION_WORKSPACES } from '../types';

interface LabHeaderProps {
  activeQuestion: QuestionId;
  onSelectQuestion: (id: QuestionId) => void;
}

export const LabHeader: React.FC<LabHeaderProps> = ({
  activeQuestion,
  onSelectQuestion,
}) => {
  return (
    <div className="mb-6 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="block font-telemetry text-[11px] font-bold uppercase tracking-wider text-[#00F0FF]">
            Race Engineering &amp; Telemetry Intelligence
          </span>
          <h1 className="font-display text-[28px] sm:text-[34px] font-bold uppercase tracking-tight text-white leading-tight">
            Analytics
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#94A3B8] font-body">
            Understand the race beyond the results — pit strategy, pace deltas, tyre wear slopes, and circuit DNA.
          </p>
        </div>

        <Link
          href="/teammates"
          className="inline-flex items-center gap-2 self-start sm:self-end px-3.5 py-2 rounded-[6px] bg-[#0C1017] border border-[#2E3746] hover:border-[#00F0FF] text-xs font-label font-semibold text-white transition-colors"
        >
          <span>Teammate H2H Battles</span>
          <span className="text-[#00F0FF]">→</span>
        </Link>
      </div>

      {/* Stitch Workspace Navigation Pills */}
      <div className="flex flex-wrap items-center gap-1.5 bg-[#0C1017] border border-[#2E3746] p-1.5 rounded-[6px]">
        {QUESTION_WORKSPACES.map((q) => {
          const isActive = activeQuestion === q.id || (activeQuestion === 'time_lost' && q.id === 'replay');
          return (
            <button
              key={q.id}
              onClick={() => onSelectQuestion(q.id)}
              type="button"
              className={`px-3 py-2 rounded-[4px] font-label text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                isActive
                  ? 'bg-[#141923] border-[#00F0FF] text-[#00F0FF]'
                  : 'border-transparent text-[#94A3B8] hover:text-white hover:bg-[#141923]/60'
              }`}
            >
              {q.title}
            </button>
          );
        })}
      </div>
    </div>
  );
};
