'use client';

import React from 'react';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { SeasonProvider, useSeason } from '../contexts/SeasonContext';
import { ThemeProvider, useTheme, F1Theme } from '../contexts/ThemeContext';
import AuthGate from './AuthGate';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import OfflineState from './states/OfflineState';
import { getAvatarPreset } from '../lib/avatarPresets';
import ConstructorLogo from './ConstructorLogo';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <SeasonProvider>
          <DashboardLayout>{children}</DashboardLayout>
        </SeasonProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user, isLoading, logout } = useAuth();
  const { selectedSeason, setSelectedSeason } = useSeason();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const [activeAvatarId, setActiveAvatarId] = React.useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('paddock_avatar_preset') || 'paddock_engineer';
    }
    return 'paddock_engineer';
  });

  React.useEffect(() => {
    const handleAvatarChange = () => {
      if (typeof window !== 'undefined') {
        setActiveAvatarId(localStorage.getItem('paddock_avatar_preset') || 'paddock_engineer');
      }
    };
    window.addEventListener('paddock_avatar_changed', handleAvatarChange);
    return () => window.removeEventListener('paddock_avatar_changed', handleAvatarChange);
  }, []);

  if (isLoading) {
    return (
      <div className="loading" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        Initializing telemetry systems…
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthGate />;
  }

  const thisYear = Math.max(2026, new Date().getFullYear());
  const seasons: number[] = [];
  for (let y = thisYear; y >= 1950; y--) {
    seasons.push(y);
  }

  const navLinks = [
    { name: 'Overview', path: '/' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Standings', path: '/standings' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'Circuit Specialist', path: '/compare' },
    { name: 'Drivers', path: '/drivers' },
    { name: 'Teammates', path: '/teammates' },
    { name: 'Replay', path: '/replay' },
    { name: 'News', path: '/news' },
    { name: 'Strategy Lab', path: '/lab' },
    { name: 'Race Predictor', path: '/predictor' },
    { name: 'Race Tracker', path: '/tracker' },
    { name: 'Live Intelligence (DEMO)', path: '/live' },
    { name: 'Account Settings', path: '/account' },
    { name: 'Help & Support', path: '/support' },
  ];

  return (
    <>
      {/* Network Offline Listener Banner */}
      <OfflineState />

      {/* Translucent Team Background Wallpaper */}
      <div className="f1-theme-wallpaper"></div>

      {/* Mobile Drawer Overlay Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="mobile-backdrop-overlay" 
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sticky Navigation Header & Phone Top Strip Bar */}
      <div className="sticky top-0 z-50 w-full">
        <header className="top-header">
          <div className="top-header-brand-row">
            <button 
              className="mobile-menu-btn"
              aria-label="Toggle Navigation Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
            
            <div className="brand shrink-0">
              <span className="dot"></span>PADDOCK<small className="hidden xl:block">ANALYTICS &amp; RACE TRACKER</small>
            </div>

            {/* Stitch Live Telemetry Stream Badges (Only on wide desktop to prevent header wrap on tablet/laptop) */}
            <div className="hidden xl:flex items-center gap-2 ml-4 pl-4 border-l border-white/10 shrink-0">
              <span className="data-chip px-2.5 py-1 text-[10px] text-emerald-300 font-bold border-emerald-500/30 flex items-center gap-1.5 shadow-sm">
                <span className="stitch-live-dot"></span>
                <span>240 FPS (4ms)</span>
              </span>
              <span className="data-chip px-2.5 py-1 text-[10px] text-cyan-300 font-bold border-cyan-500/30 hidden 2xl:inline-flex shadow-sm">
                PIT-WALL TELEMETRY
              </span>
              <span className="data-chip px-2.5 py-1 text-[10px] text-amber-300 font-bold border-amber-500/30 hidden 2xl:inline-flex shadow-sm">
                FIA GREEN FLAG
              </span>
            </div>
          </div>

          <div className="header-controls">
            <label htmlFor="seasonSelect" className="sr-only" style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', border: 0 }}>Select F1 Season</label>
            <select 
              id="seasonSelect" 
              title="Season"
              aria-label="Select F1 Season"
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="max-w-[90px] sm:max-w-[120px] md:max-w-[140px] xl:max-w-none truncate shrink-0 cursor-pointer text-xs"
            >
              <option value="2026">2026 (Current Season)</option>
              {seasons.filter(y => String(y) !== '2026').map(y => (
                <option key={y} value={y.toString()}>{y}</option>
              ))}
            </select>

            <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 bg-[#0D121F] hover:bg-slate-900 border border-slate-700/80 hover:border-slate-500 focus-within:border-cyan-400 focus-within:ring-1 focus-within:ring-cyan-400/40 rounded-lg shadow-inner h-[34px] sm:h-[36px] shrink-0 transition-all">
              <div className="w-4.5 h-4.5 sm:w-5 sm:h-5 flex items-center justify-center shrink-0" title={`${(theme === 'default' ? 'checkered' : theme).toUpperCase()} Company Symbol`}>
                <ConstructorLogo themeId={theme} size={16} />
              </div>
              <label htmlFor="themeSelect" className="sr-only">Select F1 Team Theme</label>
              <select 
                id="themeSelect" 
                title="F1 Team Theme"
                aria-label="Select F1 Team Theme"
                value={theme === 'default' ? 'checkered' : theme}
                onChange={(e) => setTheme(e.target.value as F1Theme)}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}
                className="bg-transparent border-0 text-slate-200 focus:outline-none max-w-[85px] sm:max-w-[110px] md:max-w-[130px] xl:max-w-none truncate cursor-pointer py-0 text-xs"
              >
                <option value="checkered" className="bg-[#0B0E14] text-white">🏁 Checkered</option>
                <option value="ferrari" className="bg-[#0B0E14] text-white">Ferrari</option>
                <option value="redbull" className="bg-[#0B0E14] text-white">Red Bull</option>
                <option value="mercedes" className="bg-[#0B0E14] text-white">Mercedes-AMG</option>
                <option value="mclaren" className="bg-[#0B0E14] text-white">McLaren</option>
                <option value="aston" className="bg-[#0B0E14] text-white">Aston Martin</option>
                <option value="alpine" className="bg-[#0B0E14] text-white">Alpine</option>
                <option value="haas" className="bg-[#0B0E14] text-white">Haas</option>
                <option value="racingbulls" className="bg-[#0B0E14] text-white">Racing Bulls</option>
                <option value="sauber" className="bg-[#0B0E14] text-white">Sauber</option>
                <option value="williams" className="bg-[#0B0E14] text-white">Williams</option>
              </select>
            </div>

            {user && (
              <Link 
                href="/account"
                className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 h-[34px] sm:h-[36px] bg-[#0D121F] hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-400 rounded-lg text-xs font-mono transition-all shadow-md group shrink-0"
                title="View Account Settings & Profile"
              >
                <div className={`w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-md ${getAvatarPreset(activeAvatarId).bgGradient} ${getAvatarPreset(activeAvatarId).borderColor} border flex items-center justify-center font-black text-[9px] transition-all overflow-hidden shrink-0 shadow relative`}>
                  {getAvatarPreset(activeAvatarId).photoUrl ? (
                    <img
                      src={getAvatarPreset(activeAvatarId).photoUrl}
                      alt="Pilot Avatar"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  ) : null}
                  <span className={`font-black text-white text-[9px] drop-shadow ${getAvatarPreset(activeAvatarId).photoUrl ? 'hidden' : ''}`}>
                    {getAvatarPreset(activeAvatarId).badgeText || (user.name ? user.name.slice(0, 2).toUpperCase() : 'F1')}
                  </span>
                </div>
                <div className="hidden sm:block text-left">
                  <span className="font-black text-white group-hover:text-cyan-300 block text-[11px] leading-tight transition-colors max-w-[80px] sm:max-w-[100px] md:max-w-[125px] xl:max-w-[170px] truncate">{user.name || user.username}</span>
                  <span className="text-[9px] text-purple-400 hidden xl:block max-w-[170px] truncate">{user.role || 'Paddock Verified Engineer'}</span>
                </div>
              </Link>
            )}

            <button 
              id="logoutLink" 
              onClick={logout} 
              aria-label="Log out of Paddock"
              className="h-[34px] sm:h-[36px] px-2.5 sm:px-3 bg-red-950/80 hover:bg-red-900 border border-red-700 text-red-300 font-mono font-black text-xs rounded-lg transition-all shadow-md flex items-center gap-1 shrink-0"
            >
              <span className="hidden sm:inline">LOGOUT</span>
              <span>🚪</span>
            </button>
          </div>
        </header>

        {/* Mobile Quick Navigation Strip (visible ONLY on phone, hidden on laptop & tablet) */}
        <div className="mobile-subnav-strip">
          {navLinks.map(link => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.path} 
                href={link.path} 
                className={`mobile-subnav-pill ${isActive ? 'active' : ''}`}
              >
                <span className={isActive ? 'f1-text-gradient font-black' : ''}>{link.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <aside className={`side-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="side-nav-head">
          <div className="side-nav-title">TIMING TOWER</div>
          <div className="side-nav-sub">Live Telemetry &amp; Timing</div>
        </div>
        <nav className="tabs">
          {navLinks.map(link => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.path} 
                href={link.path} 
                className={`tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className={isActive ? 'f1-text-gradient font-black' : ''}>{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="wrap relative z-10">
        {children}

        {/* Data Source & Legal Attribution Footer */}
        <footer className="mt-12 p-4 bg-slate-950/60 border border-slate-800/70 rounded-xl backdrop-blur-md font-sans text-[13px] text-slate-300 space-y-3 shadow-lg">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-left">
            <div>
              <span className="font-semibold text-slate-200 inline mr-2">PADDOCK TELEMETRY ANALYTICS</span>
              <span className="text-[12px] text-slate-400 font-normal">Official Formula 1 Timing &amp; Circuit Telemetry</span>
            </div>
            <div className="text-[12px] text-slate-300 font-normal whitespace-nowrap">
              Status: <span className="text-emerald-400 font-medium">● LIVE TELEMETRY (240 FPS)</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-x-6 gap-y-2 text-[13px] font-normal text-slate-300 pt-2 border-t border-slate-800/60 text-left">
            <Link href="/privacy" className="hover:underline hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="hover:underline hover:text-white transition-colors">Cookie Policy</Link>
            <Link href="/disclaimer" className="hover:underline hover:text-white transition-colors">F1 Open Data Disclaimer</Link>
            <Link href="/accessibility" className="hover:underline hover:text-white transition-colors">Accessibility Statement</Link>
            <Link href="/acceptable-use" className="hover:underline hover:text-white transition-colors">Acceptable Use</Link>
            <Link href="/security" className="hover:underline hover:text-white transition-colors">Security &amp; Disclosure</Link>
            <Link href="/support" className="hover:underline hover:text-white transition-colors">Help &amp; FAQ</Link>
          </div>
        </footer>
      </main>
    </>
  );
}
