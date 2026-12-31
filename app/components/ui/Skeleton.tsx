'use client';

import React from 'react';

/* ============================================================================
   PADDOCK GLOBAL SKELETON SHADER SYSTEM
   Flat-carbon dark motorsport placeholders (#05070A / #0C1017 / #141923 / #2E3746)
   with GPU-composited horizontal shimmer sweep & reduced-motion support.
   ============================================================================ */

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  subtle?: boolean;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full';
}

const RADIUS_MAP = {
  none: 'rounded-none',
  sm: 'rounded-[3px]',
  md: 'rounded-[4px]',
  lg: 'rounded-[6px]',
  full: 'rounded-full',
} as const;

export function Skeleton({
  className = '',
  subtle = false,
  rounded = 'md',
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`${subtle ? 'pk-skel-subtle' : 'pk-skel'} ${RADIUS_MAP[rounded]} ${className}`}
      {...props}
    />
  );
}

export function SkeletonText({
  lines = 2,
  className = '',
  subtle = false,
}: {
  lines?: number;
  className?: string;
  subtle?: boolean;
}) {
  const widths = ['w-full', 'w-[92%]', 'w-[78%]', 'w-[64%]', 'w-[84%]'];
  return (
    <div aria-hidden="true" className={`flex flex-col gap-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          subtle={subtle}
          className={`h-3 ${i === lines - 1 && lines > 1 ? 'w-3/5' : widths[i % widths.length]}`}
        />
      ))}
    </div>
  );
}

export function SkeletonHeading({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex flex-col gap-2 ${className}`}>
      <Skeleton className="h-2.5 w-28" subtle />
      <Skeleton className="h-7 w-64 max-w-full" />
    </div>
  );
}

export function SkeletonCircle({
  size = 'w-9 h-9',
  subtle = false,
  className = '',
}: {
  size?: string;
  subtle?: boolean;
  className?: string;
}) {
  return <Skeleton subtle={subtle} rounded="full" className={`${size} shrink-0 ${className}`} />;
}

export function SkeletonMedia({
  className = 'h-44 w-full',
  rounded = 'none',
}: {
  className?: string;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full';
}) {
  return <Skeleton subtle rounded={rounded} className={className} />;
}

export function SkeletonStat({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 flex flex-col gap-2 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-2.5 w-20" subtle />
        <Skeleton className="h-2.5 w-8" subtle />
      </div>
      <Skeleton className="h-7 w-24" />
      <Skeleton className="h-2.5 w-28" subtle />
    </div>
  );
}

export function SkeletonCard({
  children,
  className = '',
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`bg-[#0C1017] border border-[#2E3746] rounded-[6px] overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

/* ===== DOMAIN-SHAPED COMPOSITE SKELETONS ===== */

/** Home & Race Centre Grand Prix Hero Placeholder */
export function SkeletonHeroBanner({ variant = 'home' }: { variant?: 'home' | 'race-centre' }) {
  return (
    <div
      role="status"
      aria-label="Loading Grand Prix information"
      className="relative rounded-[6px] overflow-hidden border border-[#2E3746] bg-[#0C1017] min-h-[320px] md:min-h-[360px] p-5 sm:p-6 md:p-8 flex flex-col justify-between gap-8"
    >
      <span className="sr-only">Loading Grand Prix details…</span>
      {/* Status pills row */}
      <div className="flex flex-wrap items-center gap-2">
        <Skeleton className="h-6 w-28" />
        <Skeleton className="h-6 w-32" subtle />
        <Skeleton className="h-6 w-36" subtle />
      </div>

      {/* Main split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <SkeletonCircle size="w-4 h-4" subtle />
            <Skeleton className="h-3.5 w-60 max-w-full" subtle />
          </div>
          <Skeleton className="h-9 sm:h-11 w-[92%] max-w-[560px]" />
          <Skeleton className="h-9 sm:h-11 w-[62%] max-w-[360px]" />
          <Skeleton className="h-3.5 w-80 max-w-full mt-1" subtle />
          <div className="flex flex-wrap gap-3 pt-2">
            <Skeleton className="h-10 w-36" rounded="lg" />
            <Skeleton className="h-10 w-32" rounded="lg" subtle />
          </div>
        </div>

        <div className="lg:col-span-5 flex lg:justify-end">
          <div className="bg-[#05070A] border border-[#2E3746] rounded-[6px] p-4 w-full max-w-[400px] space-y-3">
            <div className="flex justify-between items-center border-b border-[#2E3746] pb-2">
              <Skeleton className="h-2.5 w-24" subtle />
              <Skeleton className="h-2.5 w-16" subtle />
            </div>
            {variant === 'home' ? (
              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="bg-[#0C1017] border border-[#2E3746] rounded-[4px] py-3 px-2 flex flex-col items-center gap-1.5">
                    <Skeleton className="h-6 w-9" />
                    <Skeleton className="h-2 w-8" subtle />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="bg-[#0C1017] border border-[#2E3746] rounded-[4px] p-2.5 space-y-1.5">
                    <Skeleton className="h-2 w-12" subtle />
                    <Skeleton className="h-4 w-16" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Championship Standings / Leaderboard Table Placeholder */
export function SkeletonStandingsTable({
  rows = 5,
  showAvatar = false,
  showProgressBar = false,
  compact = false,
}: {
  rows?: number;
  showAvatar?: boolean;
  showProgressBar?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      role="status"
      aria-label="Loading standings"
      className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] overflow-hidden"
    >
      <span className="sr-only">Loading standings table…</span>
      {!compact && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#2E3746]">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-3 w-12" subtle />
        </div>
      )}
      <div className="divide-y divide-[#2E3746]/70">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <Skeleton className="h-4 w-6 shrink-0" subtle />
              {showAvatar && <Skeleton className="w-8 h-8 rounded-[4px] shrink-0" />}
              <div className="flex flex-col gap-1.5 flex-1 max-w-[200px]">
                <Skeleton className="h-3.5 w-32 max-w-full" />
                {!compact && <Skeleton className="h-2.5 w-20" subtle />}
              </div>
            </div>
            {showProgressBar && (
              <Skeleton className="h-1.5 w-32 hidden md:block shrink-0" subtle rounded="full" />
            )}
            <Skeleton className="h-4 w-10 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Live Timing Tower Compact Row Skeleton */
export function SkeletonTimingTower({ rows = 10 }: { rows?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading timing tower"
      className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] overflow-hidden"
    >
      <span className="sr-only">Loading live timing tower…</span>
      <div className="px-4 py-3 border-b border-[#2E3746] flex items-center justify-between">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-3 w-20" subtle />
      </div>
      <div className="divide-y divide-[#2E3746]/60">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="px-3 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-3.5 w-5" subtle />
              <Skeleton className="h-3.5 w-1 rounded-none" />
              <Skeleton className="h-3.5 w-10" />
            </div>
            <Skeleton className="h-3 w-12" subtle />
            <SkeletonCircle size="w-5 h-5" subtle />
            <Skeleton className="h-3.5 w-16" />
            <div className="hidden sm:flex items-center gap-1">
              <Skeleton className="h-1.5 w-3.5 rounded-[1px]" subtle />
              <Skeleton className="h-1.5 w-3.5 rounded-[1px]" subtle />
              <Skeleton className="h-1.5 w-3.5 rounded-[1px]" subtle />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Telemetry / Strategy Chart Placeholder */
export function SkeletonChartPanel({
  height = 'h-[160px]',
  showHeader = true,
  variant = 'line',
}: {
  height?: string;
  showHeader?: boolean;
  variant?: 'line' | 'bars';
}) {
  return (
    <div
      role="status"
      aria-label="Loading chart"
      className="bg-[#05070A] border border-[#2E3746] rounded-[4px] p-4 flex flex-col gap-3"
    >
      <span className="sr-only">Loading telemetry chart…</span>
      {showHeader && (
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-2.5 w-48 max-w-full" subtle />
          <Skeleton className="h-2.5 w-20" subtle />
        </div>
      )}
      <div className={`relative ${height} w-full flex flex-col justify-between`}>
        {/* Subtle Y-gridlines */}
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="w-full h-px bg-[#2E3746]/45" />
        ))}

        {variant === 'line' ? (
          <svg
            viewBox="0 0 600 120"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <polyline
              fill="none"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinejoin="round"
              points="0,85 75,78 145,58 215,66 290,42 365,52 440,32 520,44 600,26"
            />
            <polyline
              fill="none"
              stroke="#141923"
              strokeWidth="2"
              strokeDasharray="6 5"
              points="0,95 95,88 180,72 260,76 340,60 420,64 510,48 600,54"
            />
          </svg>
        ) : (
          <div className="absolute inset-0 flex items-end justify-between gap-2 px-2 pb-1">
            {[42, 68, 54, 82, 60, 74, 48, 88, 64, 52, 72, 40].map((pct, i) => (
              <Skeleton
                key={i}
                subtle
                rounded="sm"
                className="flex-1"
                style={{ height: `${pct}%` }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/** Interactive Circuit Map Vector Placeholder */
export function SkeletonCircuitMap({ height = 'h-[320px]' }: { height?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading circuit map"
      className={`bg-[#05070A] border border-[#2E3746] rounded-[6px] p-4 flex flex-col justify-between ${height}`}
    >
      <span className="sr-only">Loading circuit topology map…</span>
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-3 w-48 max-w-[65%]" subtle />
        <Skeleton className="h-3 w-24" subtle />
      </div>
      <div className="flex-1 flex items-center justify-center relative py-4">
        <svg viewBox="0 0 360 180" className="w-full max-w-[420px] h-full opacity-75" aria-hidden="true">
          <path
            d="M 55 135 L 40 135 Q 25 135 30 112 L 50 55 Q 60 35 88 32 L 165 26 Q 210 24 228 48 L 285 78 Q 315 95 295 118 L 235 134 Q 208 140 190 120 L 168 98 Q 150 85 132 108 L 112 135 Z"
            fill="none"
            stroke="#1E293B"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="88" cy="32" r="5" fill="#2E3746" />
          <circle cx="285" cy="78" r="5" fill="#2E3746" />
          <circle cx="190" cy="120" r="5" fill="#2E3746" />
        </svg>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <Skeleton className="h-2.5 w-8" subtle />
          <Skeleton className="h-2.5 w-8" subtle />
          <Skeleton className="h-2.5 w-8" subtle />
        </div>
        <Skeleton className="h-2.5 w-28" subtle />
      </div>
    </div>
  );
}

/** News Lead Story + 2 Secondary Cards (Home) */
export function SkeletonNewsShowcase() {
  return (
    <div role="status" aria-label="Loading latest F1 news" className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <span className="sr-only">Loading latest news…</span>
      <SkeletonCard className="lg:col-span-7 flex flex-col">
        <SkeletonMedia className="h-56 sm:h-64 w-full" />
        <div className="p-5 flex flex-col gap-2.5">
          <Skeleton className="h-2.5 w-28" subtle />
          <Skeleton className="h-5 w-[90%]" />
          <Skeleton className="h-5 w-[65%]" />
          <SkeletonText lines={2} subtle className="pt-1" />
        </div>
      </SkeletonCard>
      <div className="lg:col-span-5 flex flex-col gap-4">
        {[0, 1].map((i) => (
          <SkeletonCard key={i} className="p-4 flex gap-3.5 items-start flex-1">
            <SkeletonMedia className="w-24 sm:w-28 h-20 shrink-0" rounded="md" />
            <div className="flex-1 space-y-2 pt-0.5">
              <Skeleton className="h-2.5 w-20" subtle />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-2.5 w-5/6" subtle />
            </div>
          </SkeletonCard>
        ))}
      </div>
    </div>
  );
}

/** News Page Full Feed Skeleton (Hero + 6 Cards) */
export function SkeletonNewsFeed({ cards = 6 }: { cards?: number }) {
  return (
    <div role="status" aria-label="Loading news feed" className="flex flex-col gap-6">
      <span className="sr-only">Loading F1 news feed…</span>
      <SkeletonCard className="min-h-[280px] md:min-h-[340px] p-5 sm:p-6 md:p-8 flex flex-col justify-end gap-3">
        <div className="flex gap-2">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-24" subtle />
          <Skeleton className="h-5 w-28" subtle />
        </div>
        <Skeleton className="h-8 w-[80%] max-w-2xl" />
        <Skeleton className="h-8 w-[52%] max-w-md" />
        <SkeletonText lines={2} subtle className="max-w-xl" />
        <div className="flex gap-3 pt-1">
          <Skeleton className="h-10 w-32" rounded="lg" />
          <Skeleton className="h-10 w-28" rounded="lg" subtle />
        </div>
      </SkeletonCard>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: cards }).map((_, i) => (
          <SkeletonCard key={i} className="flex flex-col">
            <SkeletonMedia className="h-44 w-full" />
            <div className="p-4 flex flex-col gap-2.5 flex-1">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-16" subtle />
                <Skeleton className="h-3 w-20" subtle />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <SkeletonText lines={2} subtle />
              <div className="mt-auto pt-3 border-t border-[#2E3746]/70 flex items-center justify-between">
                <Skeleton className="h-2.5 w-20" subtle />
                <div className="flex gap-1.5">
                  <Skeleton className="w-8 h-8" />
                  <Skeleton className="w-24 h-8" />
                </div>
              </div>
            </div>
          </SkeletonCard>
        ))}
      </div>
    </div>
  );
}

/** Analytics Overview Skeleton (Featured Insight + 5 KPIs + 2x2 Workspaces) */
export function SkeletonAnalyticsOverview() {
  return (
    <div role="status" aria-label="Loading analytics overview" className="flex flex-col gap-6">
      <span className="sr-only">Loading race analytics overview…</span>
      <SkeletonCard className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-7 w-4/5" />
          <SkeletonText lines={3} subtle />
          <Skeleton className="h-10 w-48 mt-1" rounded="lg" />
        </div>
        <div className="lg:col-span-7">
          <SkeletonChartPanel height="h-[160px]" variant="line" />
        </div>
      </SkeletonCard>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <SkeletonStat key={i} className={i === 4 ? 'col-span-2 md:col-span-1' : ''} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonCard key={i} className="p-5 flex flex-col gap-3">
            <div className="flex justify-between">
              <Skeleton className="h-3 w-36" subtle />
              <SkeletonCircle size="w-5 h-5" subtle />
            </div>
            <Skeleton className="h-6 w-3/4" />
            <SkeletonText lines={2} subtle />
            <Skeleton className="h-9 w-full mt-1" subtle />
            <Skeleton className="h-10 w-full mt-1" rounded="md" />
          </SkeletonCard>
        ))}
      </div>
    </div>
  );
}

/** Predictor Podium Forecast + Weather + Probability Table Skeleton */
export function SkeletonPredictorView() {
  return (
    <div role="status" aria-label="Loading race prediction" className="flex flex-col gap-5">
      <span className="sr-only">Loading race predictions…</span>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Podium Forecast */}
        <SkeletonCard className="lg:col-span-7 p-5 space-y-4">
          <div className="flex justify-between border-b border-[#2E3746] pb-3">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-3.5 w-40" subtle />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`bg-[#141923] border rounded-[6px] overflow-hidden ${i === 0 ? 'border-[#00F0FF]/40' : 'border-[#2E3746]'}`}
              >
                <SkeletonMedia className="h-36 w-full" />
                <div className="p-3 space-y-2">
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-10" subtle />
                  </div>
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-2.5 w-20" subtle />
                </div>
              </div>
            ))}
          </div>
        </SkeletonCard>

        {/* Track & Weather */}
        <SkeletonCard className="lg:col-span-5 p-5 space-y-4">
          <div className="flex justify-between border-b border-[#2E3746] pb-3">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-4 w-24" subtle />
          </div>
          <div className="flex items-center gap-3 bg-[#141923] border border-[#2E3746] rounded-[4px] p-3">
            <SkeletonMedia className="w-24 h-16 shrink-0" rounded="md" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-2.5 w-24" subtle />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-2.5 space-y-1.5">
                <Skeleton className="h-2 w-12" subtle />
                <Skeleton className="h-4 w-14" />
              </div>
            ))}
          </div>
        </SkeletonCard>
      </div>

      {/* 20-Driver Probability Table */}
      <SkeletonStandingsTable rows={10} showProgressBar />
    </div>
  );
}

/** Explore Directory / Corner Gallery Grid Skeleton */
export function SkeletonCornerGallery({ cards = 8 }: { cards?: number }) {
  return (
    <div role="status" aria-label="Loading corners" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <span className="sr-only">Loading corner gallery…</span>
      {Array.from({ length: cards }).map((_, i) => (
        <SkeletonCard key={i} className="flex flex-col">
          <SkeletonMedia className="h-32 w-full" />
          <div className="p-3 space-y-2">
            <div className="flex justify-between">
              <Skeleton className="h-3 w-16" subtle />
              <Skeleton className="h-3 w-10" subtle />
            </div>
            <Skeleton className="h-4 w-4/5" />
            <div className="flex gap-2 pt-1">
              <Skeleton className="h-2.5 w-14" subtle />
              <Skeleton className="h-2.5 w-12" subtle />
            </div>
          </div>
        </SkeletonCard>
      ))}
    </div>
  );
}

/** My Paddock Profile Header Skeleton */
export function SkeletonProfileCard() {
  return (
    <div role="status" aria-label="Loading profile" className="flex flex-col gap-5">
      <span className="sr-only">Loading Paddock workspace…</span>
      <SkeletonCard className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Skeleton className="w-16 h-16 shrink-0" rounded="lg" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-3 w-36" subtle />
            <div className="flex gap-1.5">
              <Skeleton className="h-4 w-24" subtle />
              <Skeleton className="h-4 w-24" subtle />
            </div>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Skeleton className="h-9 w-24" rounded="lg" />
          <Skeleton className="h-9 w-28" rounded="lg" subtle />
        </div>
      </SkeletonCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonStat key={i} />
        ))}
      </div>
    </div>
  );
}

/** App Initialization Shell (replaces blank text loading screen) */
export function SkeletonAppShell() {
  return (
    <div
      role="status"
      aria-label="Initializing Paddock"
      className="min-h-screen bg-[#05070A] flex flex-col"
    >
      <span className="sr-only">Initializing Paddock telemetry…</span>
      {/* Header skeleton */}
      <div className="h-[60px] bg-[#0C1017] border-b border-[#2E3746] px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-[#FF1801] rotate-45 shrink-0" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-2 w-24" subtle />
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-4">
          {[52, 76, 84, 62, 60, 44, 52, 74].map((w, i) => (
            <Skeleton key={i} className="h-3" subtle style={{ width: `${w}px` }} />
          ))}
        </div>
        <Skeleton className="h-8 w-24" rounded="lg" />
      </div>

      {/* Main page skeleton */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 md:px-6 py-6 flex flex-col gap-6">
        <SkeletonHeroBanner variant="home" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SkeletonStandingsTable rows={3} />
          <SkeletonStandingsTable rows={3} />
        </div>
      </div>
    </div>
  );
}
