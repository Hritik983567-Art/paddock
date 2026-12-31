'use client';

import React from 'react';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { SeasonProvider, useSeason } from '../contexts/SeasonContext';
import AuthGate from './AuthGate';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import OfflineState from './states/OfflineState';
import { Icon } from './ui/Icon';
import { SkeletonAppShell } from './ui/Skeleton';
import { PageTransition, OriginMenu, useGlideIndicator } from './ui/Motion';
import { ToastProvider } from './ui/Toast';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <SeasonProvider>
        <ToastProvider>
          <DashboardLayout>{children}</DashboardLayout>
        </ToastProvider>
      </SeasonProvider>
    </AuthProvider>
  );
}

interface NavItem {
  name: string;
  shortName: string;
  path: string;
  icon: string;
  matchPaths: string[];
}

const PRIMARY_NAV: NavItem[] = [
  { name: 'Home', shortName: 'Home', path: '/', icon: 'home', matchPaths: ['/'] },
  {
    name: 'Race Centre',
    shortName: 'Race',
    path: '/standings',
    icon: 'calendar_month',
    matchPaths: ['/standings', '/schedule', '/drivers', '/tracker'],
  },
  {
    name: 'Live & Replay',
    shortName: 'Live',
    path: '/live',
    icon: 'sensors',
    matchPaths: ['/live', '/replay'],
  },
  {
    name: 'Analytics',
    shortName: 'Analytics',
    path: '/lab',
    icon: 'monitoring',
    matchPaths: ['/lab', '/teammates'],
  },
  {
    name: 'Predictor',
    shortName: 'Predictor',
    path: '/predictor',
    icon: 'auto_graph',
    matchPaths: ['/predictor'],
  },
  {
    name: 'News',
    shortName: 'News',
    path: '/news',
    icon: 'newspaper',
    matchPaths: ['/news'],
  },
  {
    name: 'Explore',
    shortName: 'Explore',
    path: '/gallery',
    icon: 'explore',
    matchPaths: ['/gallery', '/compare'],
  },
  {
    name: 'My Paddock',
    shortName: 'My Paddock',
    path: '/account',
    icon: 'person',
    matchPaths: ['/account', '/support'],
  },
];

function isNavActive(item: NavItem, pathname: string): boolean {
  if (item.path === '/') return pathname === '/';
  return item.matchPaths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function getInitials(name?: string, username?: string): string {
  const source = (name || username || 'F1').trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

function formatShortName(name?: string, username?: string): string {
  const source = (name || username || 'Engineer').trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}. ${parts[parts.length - 1]}`;
  }
  return source.length > 14 ? `${source.slice(0, 12)}…` : source;
}

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user, isLoading, logout } = useAuth();
  const { selectedSeason, setSelectedSeason, activeSeason, availableSeasons } = useSeason();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = React.useState(false);
  const profileMenuRef = React.useRef<HTMLDivElement>(null);

  const activeNavKey = PRIMARY_NAV.find((n) => isNavActive(n, pathname))?.path || '/';
  const {
    containerRef: desktopContainerRef,
    registerItem: registerDesktopItem,
    style: desktopGlideStyle,
  } = useGlideIndicator(activeNavKey);
  const {
    containerRef: tabletContainerRef,
    registerItem: registerTabletItem,
    style: tabletGlideStyle,
  } = useGlideIndicator(activeNavKey);

  React.useEffect(() => {
    setDrawerOpen(false);
    setProfileMenuOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    }
    if (profileMenuOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [profileMenuOpen]);

  const isStandaloneAuthRoute =
    pathname === '/forgot-password' ||
    pathname === '/update-password' ||
    pathname === '/unauthorized';

  if (isLoading && !isStandaloneAuthRoute) {
    return <SkeletonAppShell />;
  }

  if (!isAuthenticated && !isStandaloneAuthRoute) {
    return <AuthGate />;
  }

  if (isStandaloneAuthRoute && !isAuthenticated) {
    return <>{children}</>;
  }

  const initials = getInitials(user?.name, user?.username);
  const shortUserName = formatShortName(user?.name, user?.username);
  const activeMobileNav = PRIMARY_NAV.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-[#05070A] text-white font-body">
      <OfflineState />

      {/* GLOBAL NAVIGATION — EXACT 8 TABS (Matches Stitch Desktop / Tablet / Mobile Shells) */}
      <header className="sticky top-0 z-40 bg-[#0C1017] border-b border-[#2E3746]">
        {/* Desktop & Top Bar Row */}
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 h-[60px] flex items-center justify-between gap-4">
          {/* Existing Paddock Brand Identity (Unchanged diamond dot + PADDOCK wordmark) */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00F0FF] rounded-sm"
          >
            <span
              className="w-2.5 h-2.5 bg-[#FF1801] rounded-[2px] rotate-45 shrink-0"
              aria-hidden="true"
            />
            <div className="flex flex-col">
              <span className="font-display text-[19px] font-bold text-white tracking-[0.06em] leading-none">
                PADDOCK
              </span>
              <span className="font-label text-[10px] font-semibold text-[#94A3B8] uppercase tracking-[0.16em] leading-none mt-1">
                Beyond the Race
              </span>
            </div>
          </Link>

          {/* Desktop 8-Tab Navigation (>= 1024px) with Tap Pill Glide */}
          <nav
            ref={desktopContainerRef}
            aria-label="Primary navigation"
            className="relative hidden lg:flex items-center gap-1 overflow-x-auto py-1"
          >
            {desktopGlideStyle.ready && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-1 bottom-1 left-0 rounded-[5px] bg-white/[0.06] border-b-[2px] border-[#FF1801] shadow-[0_6px_16px_-6px_rgba(255,24,1,0.65)] ${
                  desktopGlideStyle.animated ? 'pk-pill-glide' : ''
                }`}
                style={{
                  transform: `translate3d(${desktopGlideStyle.x}px, 0, 0)`,
                  width: `${desktopGlideStyle.width}px`,
                }}
              />
            )}
            {PRIMARY_NAV.map((item) => {
              const active = isNavActive(item, pathname);
              return (
                <Link
                  key={item.path}
                  ref={registerDesktopItem(item.path)}
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`relative z-10 px-3 py-2 font-label text-[12px] font-semibold tracking-[0.03em] whitespace-nowrap transition-colors duration-300 pk-press-squash ${
                    active ? 'text-white' : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: User Profile Chip + Dropdown + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0" ref={profileMenuRef}>
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((v) => !v)}
                aria-expanded={profileMenuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-2 bg-[#141923] border border-[#2E3746] rounded-[6px] px-2.5 py-1.5 hover:border-[#00F0FF] transition-colors duration-200 pk-press-squash focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00F0FF] cursor-pointer"
              >
                <span className="w-6 h-6 rounded-[4px] bg-[#0C1017] border border-[#2E3746] flex items-center justify-center font-telemetry text-[11px] font-bold text-[#00F0FF] tabular-nums">
                  {initials}
                </span>
                <span className="hidden sm:inline font-label text-[12px] font-semibold text-white whitespace-nowrap">
                  {shortUserName}
                </span>
              </button>

              <OriginMenu
                open={profileMenuOpen}
                origin="top right"
                align="right"
                onClose={() => setProfileMenuOpen(false)}
                className="w-64 bg-[#0C1017] border border-[#2E3746] rounded-[8px] shadow-2xl p-3 space-y-3"
              >
                  <div className="border-b border-[#2E3746] pb-2.5">
                    <p className="font-display text-sm font-bold text-white truncate">
                      {user?.name || user?.username}
                    </p>
                    <p className="font-body text-[11px] text-[#94A3B8] truncate">
                      {user?.email || user?.role || 'Paddock Member'}
                    </p>
                  </div>

                  {/* Season Control */}
                  <div className="space-y-1">
                    <label
                      htmlFor="headerSeasonSelect"
                      className="block font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]"
                    >
                      Active Season
                    </label>
                    <select
                      id="headerSeasonSelect"
                      value={selectedSeason}
                      onChange={(e) => setSelectedSeason(e.target.value)}
                      className="w-full h-9 px-2.5 bg-[#141923] border border-[#2E3746] rounded-[6px] text-xs font-telemetry font-semibold text-white focus:outline-none focus:border-[#00F0FF]"
                    >
                      {availableSeasons.map((y) => (
                        <option key={y} value={y}>
                          {y === activeSeason ? `${y} (Active Season)` : y}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1 pt-2 border-t border-[#2E3746]">
                    <Link
                      href="/account"
                      className="flex items-center gap-2 px-2.5 py-2 rounded-[6px] text-xs font-label text-white hover:bg-[#141923] transition-colors"
                    >
                      <Icon name="person" size={16} className="text-[#00F0FF]" />
                      My Paddock &amp; Settings
                    </Link>
                    <Link
                      href="/support"
                      className="flex items-center gap-2 px-2.5 py-2 rounded-[6px] text-xs font-label text-[#94A3B8] hover:text-white hover:bg-[#141923] transition-colors"
                    >
                      <Icon name="help" size={16} />
                      Help &amp; FAQ
                    </Link>
                    <button
                      type="button"
                      onClick={logout}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-[6px] text-xs font-label text-[#FF1801] hover:bg-[#FF1801]/10 transition-colors cursor-pointer text-left"
                    >
                      <Icon name="logout" size={16} />
                      Sign Out
                    </button>
                  </div>
              </OriginMenu>
            </div>

            {/* Mobile Drawer Trigger (< 768px) */}
            <div className="block md:hidden">
              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                aria-label="Open all navigation routes"
                className="inline-flex items-center justify-center w-9 h-9 bg-[#141923] border border-[#2E3746] rounded-[6px] text-white hover:border-[#00F0FF] transition-colors cursor-pointer"
              >
                <Icon name={drawerOpen ? 'close' : 'menu'} size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Tablet 8-Tab Row (768px - 1023px — Matches home_tablet_768) with Tap Pill Glide */}
        <nav
          ref={tabletContainerRef}
          aria-label="Tablet navigation"
          className="relative hidden md:flex lg:hidden items-center justify-between border-t border-[#2E3746] px-4 py-1 overflow-x-auto bg-[#0C1017]"
        >
          {tabletGlideStyle.ready && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-1 bottom-1 left-0 rounded-[5px] bg-white/[0.06] border-b-[2px] border-[#FF1801] shadow-[0_6px_16px_-6px_rgba(255,24,1,0.65)] ${
                tabletGlideStyle.animated ? 'pk-pill-glide' : ''
              }`}
              style={{
                transform: `translate3d(${tabletGlideStyle.x}px, 0, 0)`,
                width: `${tabletGlideStyle.width}px`,
              }}
            />
          )}
          {PRIMARY_NAV.map((item) => {
            const active = isNavActive(item, pathname);
            return (
              <Link
                key={item.path}
                ref={registerTabletItem(item.path)}
                href={item.path}
                aria-current={active ? 'page' : undefined}
                className={`relative z-10 px-3 py-2 font-label text-[12px] font-semibold whitespace-nowrap transition-colors duration-300 pk-press-squash ${
                  active ? 'text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Mobile Full Navigation Drawer ("All 8" Overlay) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/75"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[#0C1017] border-l border-[#2E3746] p-5 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#2E3746]">
                <span className="font-display text-base font-bold tracking-wider uppercase text-white">
                  All 8 Sections
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-8 h-8 rounded-[6px] bg-[#141923] border border-[#2E3746] flex items-center justify-center text-white"
                >
                  <Icon name="close" size={18} />
                </button>
              </div>

              <nav className="flex flex-col gap-1">
                {PRIMARY_NAV.map((item) => {
                  const active = isNavActive(item, pathname);
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-center gap-3 px-3 py-3 rounded-[6px] font-label text-sm font-semibold border transition-colors ${
                        active
                          ? 'bg-[#141923] text-white border-[#FF1801]/60'
                          : 'text-[#94A3B8] border-transparent hover:text-white hover:bg-[#141923]'
                      }`}
                    >
                      <Icon
                        name={item.icon}
                        size={19}
                        className={active ? 'text-[#FF1801]' : 'text-[#94A3B8]'}
                      />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-[#2E3746] space-y-2">
                <p className="font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Direct Views
                </p>
                <div className="grid grid-cols-2 gap-1.5 text-xs font-label">
                  <Link href="/schedule" onClick={() => setDrawerOpen(false)} className="px-2.5 py-2 rounded-[6px] bg-[#141923] border border-[#2E3746] text-[#94A3B8] hover:text-white">Schedule</Link>
                  <Link href="/drivers" onClick={() => setDrawerOpen(false)} className="px-2.5 py-2 rounded-[6px] bg-[#141923] border border-[#2E3746] text-[#94A3B8] hover:text-white">Drivers</Link>
                  <Link href="/replay" onClick={() => setDrawerOpen(false)} className="px-2.5 py-2 rounded-[6px] bg-[#141923] border border-[#2E3746] text-[#94A3B8] hover:text-white">Replay</Link>
                  <Link href="/teammates" onClick={() => setDrawerOpen(false)} className="px-2.5 py-2 rounded-[6px] bg-[#141923] border border-[#2E3746] text-[#94A3B8] hover:text-white">Teammates</Link>
                  <Link href="/compare" onClick={() => setDrawerOpen(false)} className="px-2.5 py-2 rounded-[6px] bg-[#141923] border border-[#2E3746] text-[#94A3B8] hover:text-white">Compare</Link>
                  <Link href="/tracker" onClick={() => setDrawerOpen(false)} className="px-2.5 py-2 rounded-[6px] bg-[#141923] border border-[#2E3746] text-[#94A3B8] hover:text-white">Race Tracker</Link>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={logout}
              className="mt-6 w-full flex items-center justify-center gap-2 py-2.5 rounded-[6px] bg-[#141923] border border-[#FF1801]/50 text-[#FF1801] text-xs font-label font-semibold"
            >
              <Icon name="logout" size={16} />
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT SHELL */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-6 py-5 md:py-6 pb-24 md:pb-12">
        <PageTransition routeKey={pathname}>{children}</PageTransition>
      </main>

      {/* CLEAN STITCH FOOTER */}
      <footer className="border-t border-[#2E3746] bg-[#0C1017] pb-20 md:pb-0">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-5 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="font-label font-semibold tracking-widest uppercase text-[#94A3B8]">
              PADDOCK · BEYOND THE RACE
            </span>
            <span className="font-telemetry text-[11px] font-semibold tracking-wider uppercase text-[#94A3B8] tabular-nums">
              {selectedSeason} FIA FORMULA 1 WORLD CHAMPIONSHIP
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] font-body text-[#94A3B8] border-t border-[#2E3746]/70 pt-3">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
            <Link href="/disclaimer" className="hover:text-white transition-colors">F1 Open Data Disclaimer</Link>
            <Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
            <Link href="/acceptable-use" className="hover:text-white transition-colors">Acceptable Use</Link>
            <Link href="/security" className="hover:text-white transition-colors">Security</Link>
            <Link href="/support" className="hover:text-white transition-colors">Help &amp; FAQ</Link>
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM NAVIGATION BAR (< 768px — Matches Stitch Mobile 390) */}
      <div className="block md:hidden">
        <nav
          aria-label="Mobile navigation"
          className="fixed bottom-0 left-0 right-0 z-40 h-[64px] bg-[#0C1017] border-t border-[#2E3746] grid grid-cols-5"
        >
          {activeMobileNav.map((item) => {
            const active = isNavActive(item, pathname);
            return (
              <Link
                key={item.path}
                href={item.path}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 text-[10px] font-label font-semibold transition-colors ${
                  active ? 'text-[#FF1801]' : 'text-[#94A3B8]'
                }`}
              >
                <Icon name={item.icon} size={20} filled={active} />
                <span>{item.shortName}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-label font-semibold transition-colors cursor-pointer ${
              drawerOpen || PRIMARY_NAV.slice(4).some((n) => isNavActive(n, pathname))
                ? 'text-[#00F0FF]'
                : 'text-[#94A3B8]'
            }`}
          >
            <Icon name="apps" size={20} />
            <span>All 8</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
