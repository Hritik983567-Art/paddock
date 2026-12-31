'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchF1News, NewsItem } from '../utils/api';
import { getSavedItems, toggleSavedItem, subscribePaddockStore, recordActivity } from '../lib/paddockStore';
import { Icon } from '../components/ui/Icon';
import { SkeletonNewsFeed } from '../components/ui/Skeleton';
import { GlideSegmented, InteractiveCard, OriginMenu, ParallaxMedia, RollingCounter } from '../components/ui/Motion';
import { useToast } from '../components/ui/Toast';

type CategoryFilter = 'ALL' | 'RACE WEEKEND' | 'DRIVERS' | 'TEAMS' | 'TECHNICAL' | 'FIA' | 'F1';

interface EnrichedNewsItem extends NewsItem {
  id: string;
  category: CategoryFilter;
  formattedTime: string;
  dateStamp: string;
  cleanSnippet: string;
  heroImage: string;
}

const CATEGORIES: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'ALL', label: 'All News' },
  { id: 'RACE WEEKEND', label: 'Race Weekend' },
  { id: 'DRIVERS', label: 'Drivers' },
  { id: 'TEAMS', label: 'Teams' },
  { id: 'TECHNICAL', label: 'Technical' },
  { id: 'FIA', label: 'Regulations & FIA' },
  { id: 'F1', label: 'General F1' },
];

const FALLBACK_IMAGES: Record<CategoryFilter, string> = {
  ALL: '/images/stitch/wet-sprint-cars.png',
  'RACE WEEKEND': '/images/stitch/paddock-garages.png',
  DRIVERS: '/images/stitch/driver-piastri.png',
  TEAMS: '/images/stitch/constructor-garage.png',
  TECHNICAL: '/images/stitch/aero-wing-detail.png',
  FIA: '/images/stitch/pitwall-strategy.png',
  F1: '/images/stitch/hero-spa.png',
};

function decodeHtmlEntities(str: string): string {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8217;/g, '’')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—');
}

function classifyCategory(text: string): CategoryFilter {
  const t = text.toLowerCase();
  if (/aerodynamic|engine|sidepod|wing|floor|chassis|power unit|suspension|telemetry|setup|gearbox|upgrade|technical/.test(t)) return 'TECHNICAL';
  if (/fia|steward|penalty|regulation|rule|investigation|disqualified|fine|directive|scrutineering/.test(t)) return 'FIA';
  if (/grand prix|gp|qualifying|sprint|pole|practice|fp1|fp2|fp3|podium|race|grid|pit stop|undercut|safety car/.test(t)) return 'RACE WEEKEND';
  if (/driver|contract|seat|rookie|hamilton|verstappen|leclerc|norris|piastri|lawson|perez|sainz|alonso|russell|antonelli/.test(t)) return 'DRIVERS';
  if (/team|constructor|pit wall|red bull|ferrari|mclaren|mercedes|aston martin|alpine|williams|haas|sauber|audi|cadillac/.test(t)) return 'TEAMS';
  return 'F1';
}

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'latest' | 'oldest'>('latest');
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [lastSyncedAt, setLastSyncedAt] = useState<string>('');
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const sortMenuRef = React.useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (sortMenuRef.current && !sortMenuRef.current.contains(e.target as Node)) {
        setSortMenuOpen(false);
      }
    }
    if (sortMenuOpen) document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [sortMenuOpen]);

  const syncSavedIds = useCallback(() => {
    const items = getSavedItems().filter((i) => i.type === 'news');
    setSavedIds(new Set(items.map((i) => i.id)));
  }, []);

  useEffect(() => {
    syncSavedIds();
    return subscribePaddockStore(syncSavedIds);
  }, [syncSavedIds]);

  const loadNews = useCallback(async (forceRefresh = false, isBackground = false, notify = false) => {
    if (!isBackground) setLoading(true);
    else setIsSyncing(true);
    setError('');
    try {
      const items = await fetchF1News(forceRefresh);
      setNews(items || []);
      setLastSyncedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      if (notify) {
        showToast({
          tone: 'success',
          title: 'News Feed Synced',
          message: `Loaded ${(items || []).length} articles from publisher feed.`,
        });
      }
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "We couldn't retrieve the latest paddock news.";
      if (!isBackground) {
        setError(message);
      }
      if (notify) {
        showToast({ tone: 'error', title: 'Sync Failed', message });
      }
    } finally {
      setLoading(false);
      setIsSyncing(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadNews(false, false);
    const id = setInterval(() => loadNews(true, true), 45000);
    return () => clearInterval(id);
  }, [loadNews]);

  const enrichedNews: EnrichedNewsItem[] = useMemo(() => {
    return news.map((item, idx) => {
      const title = decodeHtmlEntities(item.title || '');
      const cleanSnippet = decodeHtmlEntities((item.description || '').replace(/<[^>]+>/g, '').trim());
      const category = classifyCategory(`${title} ${cleanSnippet}`);
      const d = new Date(item.pubDate);
      const valid = !isNaN(d.getTime());
      const dateStamp = valid
        ? d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()
        : 'RECENT';
      const formattedTime = valid
        ? `${dateStamp} · ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}`
        : 'RECENT';
      const heroImage = item.image || item.thumbnail || item.enclosure?.link || FALLBACK_IMAGES[category];
      return {
        ...item,
        id: item.link || `news-${idx}`,
        title,
        category,
        formattedTime,
        dateStamp,
        cleanSnippet: cleanSnippet || 'Open the full article for complete Formula 1 coverage.',
        heroImage,
      };
    });
  }, [news]);

  const filteredNews = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = enrichedNews.filter((item) => {
      if (savedOnly && !savedIds.has(item.id)) return false;
      if (activeCategory !== 'ALL' && item.category !== activeCategory) return false;
      if (q && !item.title.toLowerCase().includes(q) && !item.cleanSnippet.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sortOrder === 'oldest') {
      return [...list].reverse();
    }
    return list;
  }, [enrichedNews, activeCategory, searchQuery, sortOrder, savedOnly, savedIds]);

  const featuredStory = filteredNews[0] || null;
  const gridStories = filteredNews.slice(1);

  const handleBookmark = (item: EnrichedNewsItem) => {
    const wasSaved = savedIds.has(item.id);
    toggleSavedItem({
      id: item.id,
      type: 'news',
      title: item.title,
      subtitle: item.category,
      href: item.link,
      image: item.heroImage,
    });
    showToast({
      tone: wasSaved ? 'info' : 'success',
      title: wasSaved ? 'Removed from Saved' : 'Article Saved',
      message: item.title.slice(0, 72),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 1. FEATURED STORY HERO */}
      {featuredStory && !loading && !error && (
        <section
          style={{ '--pk-stagger-idx': 0 } as React.CSSProperties}
          className="pk-stagger relative rounded-[6px] overflow-hidden border border-[#2E3746] bg-[#0C1017] group"
        >
          <ParallaxMedia
            src={featuredStory.heroImage}
            alt={featuredStory.title}
            className="min-h-[280px] md:min-h-[340px] flex flex-col justify-end p-5 sm:p-6 md:p-8"
            imgClassName="absolute inset-0 w-full h-full object-cover opacity-75 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            maxShiftPx={7}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/75 to-[#05070A]/25 pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 flex flex-col gap-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#FF1801] text-[#05070A] font-telemetry text-[10px] font-bold uppercase px-2 py-0.5 rounded-[4px]">
                  {featuredStory.category}
                </span>
                <span className="bg-[#05070A]/85 border border-[#2E3746] text-white font-telemetry text-[10px] font-semibold px-2 py-0.5 rounded-[4px]">
                  OFFICIAL FEED
                </span>
                <span className="bg-[#05070A]/85 border border-[#2E3746] text-[#94A3B8] font-telemetry text-[10px] font-semibold px-2 py-0.5 rounded-[4px] tabular-nums">
                  {featuredStory.formattedTime}
                </span>
              </div>

              <h1
                key={featuredStory.id}
                style={{ '--pk-stagger-idx': 1 } as React.CSSProperties}
                className="pk-stagger font-display text-[24px] sm:text-[30px] md:text-[36px] font-bold leading-tight text-white"
              >
                {featuredStory.title}
              </h1>
              <p className="font-body text-sm text-[#94A3B8] line-clamp-2 max-w-2xl">
                {featuredStory.cleanSnippet}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={featuredStory.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => recordActivity('NEWS ARTICLE', featuredStory.title, featuredStory.link)}
                  className="inline-flex items-center gap-2 bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold px-4 py-2.5 rounded-[6px] min-h-[40px] hover:opacity-90 transition-opacity"
                >
                  <span>Read Article</span>
                  <Icon name="arrow_forward" size={16} />
                </a>
                <button
                  type="button"
                  onClick={() => handleBookmark(featuredStory)}
                  className={`inline-flex items-center gap-1.5 border font-label text-xs font-semibold px-4 py-2.5 rounded-[6px] min-h-[40px] transition-colors cursor-pointer ${
                    savedIds.has(featuredStory.id)
                      ? 'bg-[#141923] border-[#00F0FF] text-[#00F0FF]'
                      : 'bg-[#05070A]/80 border-[#2E3746] text-white hover:border-[#00F0FF]'
                  }`}
                >
                  <Icon name="bookmark" size={16} filled={savedIds.has(featuredStory.id)} />
                  <span>{savedIds.has(featuredStory.id) ? 'Saved' : 'Save Story'}</span>
                </button>
              </div>
            </div>
          </ParallaxMedia>
        </section>
      )}

      {/* 2. SEARCH, FILTER & CATEGORY TOOLBAR */}
      <section className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          <div className="relative flex-1">
            <Icon name="search" size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search headlines, drivers, teams, or circuits…"
              className="w-full h-10 pl-10 pr-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-xs font-body text-white placeholder-[#94A3B8]/70 focus:outline-none focus:border-[#00F0FF]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative" ref={sortMenuRef}>
              <button
                type="button"
                onClick={() => setSortMenuOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={sortMenuOpen}
                aria-label="Sort news"
                className="h-10 px-3 bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] rounded-[6px] font-telemetry text-xs font-semibold text-white inline-flex items-center gap-2 cursor-pointer pk-press-squash transition-colors"
              >
                <span>{sortOrder === 'latest' ? 'LATEST FIRST' : 'OLDEST FIRST'}</span>
                <Icon name="expand_more" size={16} />
              </button>
              <OriginMenu
                open={sortMenuOpen}
                origin="top right"
                align="right"
                onClose={() => setSortMenuOpen(false)}
                className="w-44 bg-[#0C1017] border border-[#2E3746] rounded-[6px] shadow-2xl p-1.5 space-y-1"
              >
                {[
                  { id: 'latest' as const, label: 'Latest First' },
                  { id: 'oldest' as const, label: 'Oldest First' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSortOrder(opt.id);
                      setSortMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-[4px] font-telemetry text-xs font-semibold transition-colors cursor-pointer ${
                      sortOrder === opt.id
                        ? 'bg-[#141923] text-[#00F0FF]'
                        : 'text-[#94A3B8] hover:text-white hover:bg-[#141923]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </OriginMenu>
            </div>

            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`h-10 px-3 rounded-[6px] border font-telemetry text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                savedOnly
                  ? 'bg-[#00F0FF] text-[#05070A] border-[#00F0FF]'
                  : 'bg-[#141923] border-[#2E3746] text-white hover:border-[#00F0FF]'
              }`}
            >
              <Icon name="bookmark" size={15} filled={savedOnly} />
              <span>SAVED ({savedIds.size})</span>
            </button>

            <button
              type="button"
              onClick={() => loadNews(true, true, true)}
              disabled={isSyncing}
              className="h-10 px-3 rounded-[6px] bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-white font-telemetry text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer pk-press-squash"
            >
              <Icon name="refresh" size={15} className={isSyncing ? 'animate-spin text-[#00F0FF]' : ''} />
              <span>{isSyncing ? 'SYNCING' : lastSyncedAt || 'REFRESH'}</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto max-w-full scrollbar-none">
          <GlideSegmented
            ariaLabel="News Categories"
            value={activeCategory}
            onChange={(next) => setActiveCategory(next as CategoryFilter)}
            options={CATEGORIES.map((cat) => ({ id: cat.id, label: cat.label }))}
          />
        </div>
      </section>

      {/* 3. LATEST NEWS GRID */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <h2 className="font-display text-xl font-bold text-white">Latest News</h2>
            <span className="font-telemetry text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Automated Publisher Feed
            </span>
          </div>
          <span className="font-telemetry text-xs font-bold text-[#00F0FF] tabular-nums">
            <RollingCounter value={filteredNews.length} durationMs={450} /> {filteredNews.length === 1 ? 'STORY' : 'STORIES'}
          </span>
        </div>

        {loading && news.length === 0 ? (
          <SkeletonNewsFeed cards={6} />
        ) : error ? (
          <div className="bg-[#0C1017] border border-[#FF1801]/50 rounded-[6px] p-8 text-center space-y-3">
            <p className="text-sm text-red-300 font-body">{error}</p>
            <button
              type="button"
              onClick={() => loadNews(true, false)}
              className="px-4 py-2 rounded-[6px] bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold cursor-pointer"
            >
              Retry Feed Sync
            </button>
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-12 text-center space-y-2">
            <p className="font-display text-base font-bold text-white">No matching articles</p>
            <p className="font-body text-xs text-[#94A3B8]">
              {savedOnly
                ? 'Bookmark stories using the ribbon icon to read them here later.'
                : 'Try adjusting your search query or switching categories.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gridStories.map((item, idx) => {
              const isSaved = savedIds.has(item.id);
              return (
                <InteractiveCard
                  key={`${activeCategory}_${item.id}`}
                  tilt
                  spotlight
                  maxTiltDeg={3}
                  style={{ '--pk-stagger-idx': Math.min(idx, 8) } as React.CSSProperties}
                  className="pk-stagger group bg-[#0C1017] border border-[#2E3746] hover:border-[#00F0FF] rounded-[6px] flex flex-col transition-colors"
                >
                  <div className="relative z-10 h-44 bg-[#141923] overflow-hidden">
                    <img
                      src={item.heroImage}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="relative z-10 p-4 flex flex-col gap-2 flex-1">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-telemetry font-bold">
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#141923] border border-[#2E3746] text-[#00F0FF] uppercase">
                        {item.category}
                      </span>
                      <span className="text-[#94A3B8] tabular-nums">{item.formattedTime}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-white leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="font-body text-xs text-[#94A3B8] line-clamp-2">
                      {item.cleanSnippet}
                    </p>
                    <div className="mt-auto pt-3 border-t border-[#2E3746]/70 flex items-center justify-between gap-2">
                      <span className="font-telemetry text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                        F1 NEWS FEED
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleBookmark(item)}
                          aria-label={isSaved ? 'Remove bookmark' : 'Save article'}
                          className={`w-8 h-8 rounded-[4px] border flex items-center justify-center transition-colors cursor-pointer pk-press-squash ${
                            isSaved
                              ? 'bg-[#141923] border-[#00F0FF] text-[#00F0FF]'
                              : 'bg-[#141923] border-[#2E3746] text-[#94A3B8] hover:text-white'
                          }`}
                        >
                          <Icon name="bookmark" size={16} filled={isSaved} />
                        </button>
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => recordActivity('NEWS ARTICLE', item.title, item.link)}
                          className="h-8 px-3 rounded-[4px] bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-white font-label text-xs font-semibold inline-flex items-center transition-colors pk-press-squash"
                        >
                          Read Article
                        </a>
                      </div>
                    </div>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
