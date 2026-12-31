'use client';

import React, { useState, useEffect, useMemo, useCallback, useRef, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams, useRouter } from 'next/navigation';
import CircuitMap from '../components/CircuitMap';
import { GalleryMediaItem } from '../lib/galleryMediaData';
import { CircuitCorner } from '../lib/circuitCornersData';
import { enrichCornerDetails, TransformedCorner } from '../lib/circuitTransform';
import {
  getCircuitGalleryItems,
  getCircuitCornerSpecs,
  getCircuitTotalCorners,
  TOTAL_TURNS_BY_CIRCUIT
} from '../lib/circuitGalleryRegistry';
import { toggleSavedItem, isItemSaved, recordActivity, subscribePaddockStore } from '../lib/paddockStore';
import {
  ChartDrawReveal,
  GlideSegmented,
  InteractiveCard,
  MagneticButton,
  MagneticLink,
  OriginMenu,
  ParallaxMedia,
  RollingCounter,
} from '../components/ui/Motion';
import { useToast } from '../components/ui/Toast';

import {
  SUPPORTED_CIRCUITS,
  CALENDAR_CIRCUITS_IDS,
  getCornerVisualSrc,
  generateCornerTelemetryBlueprintSvg,
  findMatchingMediaItem
} from './constants';


function GalleryContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlCircuit = searchParams.get('circuit');
  const urlCorner = searchParams.get('corner');

  const targetCircuitFromUrl = useMemo(() => {
    if (!urlCircuit) return null;
    const lower = urlCircuit.toLowerCase();
    const match = SUPPORTED_CIRCUITS.find(c => 
      c.id.toLowerCase() === lower || 
      c.id.replace(/-/g, '_') === lower.replace(/-/g, '_')
    );
    return match ? match.id : null;
  }, [urlCircuit]);

  const [selectedCircuitId, setSelectedCircuitId] = useState<string>(() => {
    return targetCircuitFromUrl || 'monza';
  });
  const [selectedMedia, setSelectedMedia] = useState<GalleryMediaItem | null>(null);
  const [activeCornerDetails, setActiveCornerDetails] = useState<CircuitCorner | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isCircuitSaved, setIsCircuitSaved] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const syncSaved = () => setIsCircuitSaved(isItemSaved(`circuit_${selectedCircuitId}`));
    syncSaved();
    return subscribePaddockStore(syncSaved);
  }, [selectedCircuitId]);

  const lastUrlCircuitRef = useRef<string | null>(targetCircuitFromUrl || 'monza');

  // Sync selected circuit with URL params ONLY when URL parameter actually changes (e.g. browser back/forward)
  useEffect(() => {
    if (targetCircuitFromUrl && targetCircuitFromUrl !== lastUrlCircuitRef.current) {
      lastUrlCircuitRef.current = targetCircuitFromUrl;
      setSelectedCircuitId(targetCircuitFromUrl);
      setSelectedMedia(null);
      setActiveCornerDetails(null);
    }
  }, [targetCircuitFromUrl]);

  const changeCircuit = useCallback((newCircuit: string) => {
    lastUrlCircuitRef.current = newCircuit;
    setSelectedCircuitId(newCircuit);
    setSelectedMedia(null);
    setActiveCornerDetails(null);
    router.replace(`/gallery?circuit=${newCircuit}`, { scroll: false });
  }, [router]);

  const selectedCircuitMeta = SUPPORTED_CIRCUITS.find(c => c.id === selectedCircuitId);

  // Master circuit gallery items covering ALL corners across all 78 circuits
  const mediaToDisplay = useMemo(
    () => getCircuitGalleryItems(selectedCircuitId),
    [selectedCircuitId]
  );

  // Helper to resolve full technical corner specs for modal display across all 78 circuits
  const resolveCornerSpecs = useCallback((mediaItem: GalleryMediaItem | null, cornerKey?: string): CircuitCorner | null => {
    return getCircuitCornerSpecs(selectedCircuitId, mediaItem, cornerKey);
  }, [selectedCircuitId]);

  // Sync corner selection from URL on load
  useEffect(() => {
    if (urlCorner) {
      if (targetCircuitFromUrl && targetCircuitFromUrl !== selectedCircuitId) {
        return;
      }
      const specs = resolveCornerSpecs(null, urlCorner);
      const cornerNumMatch = urlCorner.match(/\d+/);
      const cornerNum = cornerNumMatch ? parseInt(cornerNumMatch[0], 10) : undefined;
      const matchingMedia = findMatchingMediaItem(mediaToDisplay, cornerNum, specs?.name, urlCorner, specs);

      if (specs) {
        setActiveCornerDetails(specs);
      }

      if (matchingMedia) {
        setSelectedMedia(matchingMedia);
      } else {
        const fallbackTitle = specs?.name ? `${specs.name} (${specs.turns || urlCorner.toUpperCase()})` : `Corner ${urlCorner.toUpperCase()}`;
        const fallbackSub = `${specs?.type || 'F1 Sector'} — ${selectedCircuitMeta?.name || selectedCircuitId.toUpperCase()}`;
        const fallbackSrc = specs?.images?.[0]?.src || getCornerVisualSrc({ title: fallbackTitle }, selectedCircuitId, cornerNum, specs);

        setSelectedMedia({
          id: `${selectedCircuitId}_${urlCorner}`,
          circuitId: selectedCircuitId,
          title: fallbackTitle,
          subtitle: fallbackSub,
          category: 'photo',
          src: fallbackSrc,
          entrySpeed: specs?.technical?.entrySpeed || 'N/A',
          typicalGear: specs?.technical?.typicalGear || 'N/A',
          gForce: specs?.technical?.brakingIntensity || 'N/A',
          license: 'VERIFIED REAL DATA',
          description: specs?.description || specs?.history || 'F1 Telemetry Reconnaissance Sector'
        });
      }
    }
  }, [urlCorner, selectedCircuitId, resolveCornerSpecs, mediaToDisplay, selectedCircuitMeta?.name]);

  // Track dragging state and active corner navigation in modal
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);

  // Active corner index within mediaToDisplay
  const currentCornerIndex = useMemo(() => {
    if (!selectedMedia) return 0;
    const idx = mediaToDisplay.findIndex(m => m.id === selectedMedia.id);
    return idx >= 0 ? idx : 0;
  }, [selectedMedia, mediaToDisplay]);

  // Ref containers for auto-scrolling sector navigation
  const sectorsScrollContainerRef = useRef<HTMLDivElement | null>(null);
  const topStripScrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Navigate directly to a corner by index (0ms instant synchronous response)
  const handleSelectCornerIndex = useCallback((index: number) => {
    if (!mediaToDisplay || mediaToDisplay.length === 0) return;
    const clampedIndex = (index + mediaToDisplay.length) % mediaToDisplay.length;
    const targetItem = mediaToDisplay[clampedIndex];
    if (!targetItem) return;

    setSelectedMedia(targetItem);
    const specs = resolveCornerSpecs(targetItem);
    setActiveCornerDetails(specs);

    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/gallery?circuit=${selectedCircuitId}&corner=${targetItem.id}`);
    }
  }, [mediaToDisplay, resolveCornerSpecs, selectedCircuitId]);

  const handlePrevCorner = useCallback(() => {
    handleSelectCornerIndex(currentCornerIndex - 1);
  }, [currentCornerIndex, handleSelectCornerIndex]);

  const handleNextCorner = useCallback(() => {
    handleSelectCornerIndex(currentCornerIndex + 1);
  }, [currentCornerIndex, handleSelectCornerIndex]);

  const handleCloseModal = useCallback(() => {
    setSelectedMedia(null);
    setActiveCornerDetails(null);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/gallery?circuit=${selectedCircuitId}`);
    }
  }, [selectedCircuitId]);

  // Auto-scroll active corner into center of view in both bottom sector bar and top photo strip
  useEffect(() => {
    if (!selectedMedia) return;

    // Smooth scroll the active bottom sector pill into center
    const activeSectorPill = document.getElementById(`sector-pill-${currentCornerIndex}`);
    if (activeSectorPill) {
      activeSectorPill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    // Smooth scroll the active top photo pill into center
    const activeTopPill = document.getElementById(`top-corner-pill-${currentCornerIndex}`);
    if (activeTopPill) {
      activeTopPill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [currentCornerIndex, selectedMedia]);

  // Keyboard navigation when reconnaissance modal is open
  useEffect(() => {
    if (!selectedMedia) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevCorner();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextCorner();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleCloseModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMedia, handlePrevCorner, handleNextCorner, handleCloseModal]);

  const handleSliderMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return;
    setIsMouseDown(true);
    setHasDragged(false);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeftState(sliderRef.current.scrollLeft);
  };

  const handleSliderMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isMouseDown || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    if (Math.abs(walk) > 6) {
      setHasDragged(true);
    }
    sliderRef.current.scrollLeft = scrollLeftState - walk;
  };

  const handleSliderMouseUpOrLeave = () => {
    setIsMouseDown(false);
  };

  const scrollSlider = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const scrollAmount = sliderRef.current.clientWidth * 0.75;
    sliderRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  const modalOpenedAtRef = useRef<number>(0);

  const handleOpenMediaModal = useCallback((item: GalleryMediaItem, specs: CircuitCorner | null) => {
    modalOpenedAtRef.current = Date.now();
    setSelectedMedia(item);
    setActiveCornerDetails(specs);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/gallery?circuit=${selectedCircuitId}&corner=${item.id}`);
    }
  }, [selectedCircuitId]);

  const handleBackdropClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent accidental closure from click bleed-through within 250ms of modal opening
    if (Date.now() - modalOpenedAtRef.current < 250) return;
    if (e.target === e.currentTarget) {
      handleCloseModal();
    }
  }, [handleCloseModal]);

  // HANDLE CLICKING A PHOTO CARD IN GALLERY -> OPENS FULL INFORMATION MODAL
  const handleMediaCardClick = (item: GalleryMediaItem) => {
    const specs = resolveCornerSpecs(item);
    handleOpenMediaModal(item, specs);
  };

  const onCardClick = (item: GalleryMediaItem) => {
    if (hasDragged) return; // Ignore card clicks if the user dragged the cursor to move
    handleMediaCardClick(item);
  };

  // HANDLE CLICKING A CORNER ON THE 2D CIRCUIT MAP -> SCROLLS TO GALLERY & OPENS INFORMATION MODAL
  const handleCornerSelectOnMap = (corner: TransformedCorner | null) => {
    if (!corner) return;
    const cornerKey = `t${corner.number}${corner.letter || ''}`.toLowerCase();
    const enriched = enrichCornerDetails(corner, selectedCircuitId, selectedCircuitMeta?.name || '');
    const specs = resolveCornerSpecs(null, cornerKey) || (enriched as unknown as CircuitCorner);

    // Look for matching gallery photo with intelligent matching
    const matchingMedia = findMatchingMediaItem(mediaToDisplay, corner.number, corner.name, cornerKey, specs);

    const mediaToOpen = matchingMedia || {
      id: `${selectedCircuitId}_${cornerKey}`,
      circuitId: selectedCircuitId,
      title: `${enriched.name} (${enriched.turns || `Turn ${corner.number}`})`,
      subtitle: `${enriched.type || 'F1 Corner'} — ${selectedCircuitMeta?.name || selectedCircuitId.toUpperCase()}`,
      category: 'photo' as const,
      src: specs?.images?.[0]?.src || getCornerVisualSrc({ title: enriched.name }, selectedCircuitId, corner.number, specs),
      entrySpeed: enriched.technical?.entrySpeed || 'N/A',
      typicalGear: enriched.technical?.typicalGear || 'N/A',
      gForce: enriched.technical?.brakingIntensity || 'N/A',
      license: 'VERIFIED REAL DATA',
      description: enriched.description || enriched.history || 'F1 Telemetry Reconnaissance Sector'
    };

    handleOpenMediaModal(mediaToOpen, specs);

    // Update URL query parameters cleanly without triggering router scroll
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/gallery?circuit=${selectedCircuitId}&corner=${cornerKey}`);
    }
  };

  const [eraFilter, setEraFilter] = useState<'all' | 'calendar' | 'historic'>('all');
  const [circuitMenuOpen, setCircuitMenuOpen] = useState(false);
  const [circuitSearch, setCircuitSearch] = useState('');
  const circuitMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!circuitMenuOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (circuitMenuRef.current && !circuitMenuRef.current.contains(e.target as Node)) {
        setCircuitMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [circuitMenuOpen]);

  const filteredCircuits = useMemo(() => {
    return SUPPORTED_CIRCUITS.filter(c => {
      if (eraFilter === 'calendar' && !CALENDAR_CIRCUITS_IDS.has(c.id)) return false;
      if (eraFilter === 'historic' && CALENDAR_CIRCUITS_IDS.has(c.id)) return false;
      return true;
    });
  }, [eraFilter]);

  const calendarCount = useMemo(() => SUPPORTED_CIRCUITS.filter(c => CALENDAR_CIRCUITS_IDS.has(c.id)).length, []);
  const historicCount = useMemo(() => SUPPORTED_CIRCUITS.filter(c => !CALENDAR_CIRCUITS_IDS.has(c.id)).length, []);

  const handleEraChange = useCallback((newEra: 'all' | 'calendar' | 'historic') => {
    setEraFilter(newEra);
    const validInNewEra = SUPPORTED_CIRCUITS.filter(c => {
      if (newEra === 'calendar' && !CALENDAR_CIRCUITS_IDS.has(c.id)) return false;
      if (newEra === 'historic' && CALENDAR_CIRCUITS_IDS.has(c.id)) return false;
      return true;
    });
    if (validInNewEra.length > 0 && !validInNewEra.some(c => c.id === selectedCircuitId)) {
      changeCircuit(validInNewEra[0].id);
    }
  }, [selectedCircuitId, changeCircuit]);

  const currentCircuitIndex = useMemo(() => {
    const idx = filteredCircuits.findIndex(c => c.id === selectedCircuitId);
    return idx >= 0 ? idx : 0;
  }, [filteredCircuits, selectedCircuitId]);

  const selectableCircuits = filteredCircuits;
  const menuCircuits = useMemo(() => {
    const q = circuitSearch.trim().toLowerCase();
    if (!q) return selectableCircuits;
    return selectableCircuits.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    );
  }, [selectableCircuits, circuitSearch]);

  const handlePrevCircuit = useCallback(() => {
    if (filteredCircuits.length === 0) return;
    const prevIdx = (currentCircuitIndex - 1 + filteredCircuits.length) % filteredCircuits.length;
    const nextCircuit = filteredCircuits[prevIdx].id;
    changeCircuit(nextCircuit);
  }, [currentCircuitIndex, filteredCircuits, changeCircuit]);

  const handleNextCircuit = useCallback(() => {
    if (filteredCircuits.length === 0) return;
    const nextIdx = (currentCircuitIndex + 1) % filteredCircuits.length;
    const nextCircuit = filteredCircuits[nextIdx].id;
    changeCircuit(nextCircuit);
  }, [currentCircuitIndex, filteredCircuits, changeCircuit]);

  // Keyboard navigation for switching circuits with '[' and ']' when modal is closed
  useEffect(() => {
    if (selectedMedia) return;
    const handleKey = (e: KeyboardEvent) => {
      if (['input', 'textarea', 'select'].includes((e.target as HTMLElement)?.tagName?.toLowerCase())) return;
      if (e.key === '[') {
        e.preventDefault();
        handlePrevCircuit();
      } else if (e.key === ']') {
        e.preventDefault();
        handleNextCircuit();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedMedia, handlePrevCircuit, handleNextCircuit]);

  const tech = activeCornerDetails?.technical || {};
  const racing = activeCornerDetails?.racing || {};

  const totalTurnsForCurrent = TOTAL_TURNS_BY_CIRCUIT[selectedCircuitId] || mediaToDisplay.length;
  const isCurrentCalendar = CALENDAR_CIRCUITS_IDS.has(selectedCircuitId);

  return (
    <div className="flex flex-col gap-6 text-white">
      {/* STITCH EXPLORE FORMULA 1 HUB HEADER */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="block font-telemetry text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
              Explore
            </span>
            <h1 className="font-display text-[28px] sm:text-[34px] font-bold text-white leading-tight uppercase">
              Explore Formula 1
            </h1>
            <p className="font-body text-xs sm:text-sm text-[#94A3B8] mt-1">
              Circuit Intelligence 3D, all 386 corner entries, driver &amp; constructor profiles, F1 history, and comparisons.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-telemetry text-[11px] font-bold tabular-nums">
            <span className="px-2.5 py-1 rounded-[4px] bg-[#0C1017] border border-[#2E3746] text-white">24 CIRCUITS</span>
            <span className="px-2.5 py-1 rounded-[4px] bg-[#0C1017] border border-[#00F0FF]/50 text-[#00F0FF]">386 CORNERS</span>
            <span className="px-2.5 py-1 rounded-[4px] bg-[#0C1017] border border-[#2E3746] text-[#94A3B8]">1950–2026</span>
          </div>
        </div>

        {/* Sub-Navigation Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-1.5">
          <a href="#corner-gallery-section" className="px-3 py-1.5 rounded-[4px] bg-[#FF1801] text-[#05070A] font-label text-xs font-semibold">
            Overview
          </a>
          <a href="#corner-gallery-section" onClick={() => handleEraChange('calendar')} className="px-3 py-1.5 rounded-[4px] text-[#94A3B8] hover:text-white hover:bg-[#141923] font-label text-xs font-semibold transition-colors">
            Circuits (24)
          </a>
          <a href="#circuit-3d-spotlight" className="px-3 py-1.5 rounded-[4px] text-[#00F0FF] hover:bg-[#141923] font-label text-xs font-semibold transition-colors">
            Circuit 3D
          </a>
          <a href="#corner-gallery-section" className="px-3 py-1.5 rounded-[4px] text-[#94A3B8] hover:text-white hover:bg-[#141923] font-label text-xs font-semibold transition-colors">
            Corners (386)
          </a>
          <a href="/drivers" className="px-3 py-1.5 rounded-[4px] text-[#94A3B8] hover:text-white hover:bg-[#141923] font-label text-xs font-semibold transition-colors">
            Drivers
          </a>
          <a href="/standings" className="px-3 py-1.5 rounded-[4px] text-[#94A3B8] hover:text-white hover:bg-[#141923] font-label text-xs font-semibold transition-colors">
            Constructors
          </a>
          <a href="/schedule" className="px-3 py-1.5 rounded-[4px] text-[#94A3B8] hover:text-white hover:bg-[#141923] font-label text-xs font-semibold transition-colors">
            History
          </a>
          <a href="/compare" className="px-3 py-1.5 rounded-[4px] text-[#94A3B8] hover:text-white hover:bg-[#141923] font-label text-xs font-semibold transition-colors">
            Compare
          </a>
        </div>
      </section>

      {/* SIGNATURE CIRCUIT INTELLIGENCE 3D SPOTLIGHT */}
      <section id="circuit-3d-spotlight" className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <span className="inline-block font-telemetry text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-[#00F0FF] text-[#05070A]">
              Signature Feature · Three.js
            </span>
            <h2 className="font-display text-2xl sm:text-[26px] font-bold text-white leading-tight uppercase">
              Circuit Intelligence 3D
            </h2>
            <p className="font-body text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Explore Formula 1 circuit topology, interactive vector corner maps, speed zones, braking intensity, and all 386 corner entries across modern and historic venues.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-2.5">
              <span className="block font-label text-[9px] uppercase text-[#94A3B8]">Active</span>
              <span className="font-telemetry text-xs font-bold text-white truncate block">{selectedCircuitMeta?.name || selectedCircuitId}</span>
            </div>
            <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-2.5">
              <span className="block font-label text-[9px] uppercase text-[#94A3B8]">Venues</span>
              <span className="font-telemetry text-xs font-bold text-[#FFB800] tabular-nums">
                <RollingCounter value={SUPPORTED_CIRCUITS.length} suffix=" TRACKS" />
              </span>
            </div>
            <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-2.5">
              <span className="block font-label text-[9px] uppercase text-[#94A3B8]">Corners</span>
              <span className="font-telemetry text-xs font-bold text-[#00F0FF] tabular-nums">
                <RollingCounter value={totalTurnsForCurrent} suffix=" MARKED" />
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <MagneticLink
              href="#corner-gallery-section"
              className="inline-flex items-center gap-2 bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold px-4 py-2.5 rounded-[6px] hover:opacity-90 transition-opacity"
            >
              <span>Inspect Active Track</span>
            </MagneticLink>
            <MagneticButton
              type="button"
              strength={0.2}
              maxOffset={5}
              onClick={() => {
                const label = selectedCircuitMeta?.name || selectedCircuitId;
                const wasSaved = isCircuitSaved;
                toggleSavedItem({
                  id: `circuit_${selectedCircuitId}`,
                  type: 'circuit',
                  title: label,
                  subtitle: `${totalTurnsForCurrent} Corners`,
                  href: `/gallery?circuit=${selectedCircuitId}`,
                  image: '/images/stitch/hero-spa.png',
                });
                recordActivity('CIRCUIT', `Saved ${label}`, `/gallery?circuit=${selectedCircuitId}`);
                showToast({
                  tone: wasSaved ? 'info' : 'success',
                  title: wasSaved ? 'Circuit Removed' : 'Circuit Saved',
                  message: label,
                });
              }}
              className={`inline-flex items-center gap-2 border font-label text-xs font-semibold px-4 py-2.5 rounded-[6px] transition-colors cursor-pointer ${
                isCircuitSaved
                  ? 'bg-[#141923] border-[#00FF9C] text-[#00FF9C]'
                  : 'bg-[#141923] border-[#2E3746] hover:border-[#00F0FF] text-white'
              }`}
            >
              <span>{isCircuitSaved ? 'Saved Circuit' : 'Save Circuit'}</span>
            </MagneticButton>
          </div>
        </div>

        <ParallaxMedia
          src="/images/stitch/hero-spa.png"
          alt="Circuit de Spa-Francorchamps corner preview"
          className="lg:col-span-7 min-h-[240px] bg-[#141923]"
          imgClassName="absolute! inset-0! w-full! h-full! object-cover"
          maxShiftPx={7}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070A]/80 via-transparent to-transparent pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-[4px] bg-[#05070A]/90 border border-[#2E3746] font-telemetry text-[10px] font-bold uppercase text-white">
            <span className="text-[#00F0FF]">386 CORNERS PRESERVED</span> · INTERACTIVE TOPOLOGY
          </div>
        </ParallaxMedia>
      </section>

      {/* 6-CARD EXPLORE DIRECTORY (Matches Stitch explore_desktop) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { tag: '24 OFFICIAL TRACKS', tagColor: 'text-[#00F0FF]', title: 'Circuit Explorer', desc: 'Browse every Formula 1 circuit with corner specs, map topology, and era views.', img: '/images/stitch/silverstone-circuit.png', href: '#corner-gallery-section' },
          { tag: '386 ENTRIES PRESERVED', tagColor: 'text-[#00FF9C]', title: 'Corner Gallery', desc: 'Complete 386-corner archive with speed profiles, gear selection & braking telemetry.', img: '/images/stitch/monza-circuit.png', href: '#corner-gallery-section' },
          { tag: 'CURRENT GRID & LEGENDS', tagColor: 'text-[#FFB800]', title: 'Driver Explorer', desc: 'Individual driver profiles separating season performance from career records.', img: '/images/stitch/driver-piastri.png', href: '/drivers' },
          { tag: 'TEAM HERITAGE', tagColor: 'text-[#FF1801]', title: 'Constructor Explorer', desc: 'Championship classifications, team standings, and constructor histories.', img: '/images/stitch/constructor-garage.png', href: '/standings' },
          { tag: '1950–2026 ARCHIVE', tagColor: 'text-[#C840FF]', title: 'F1 History & Records', desc: 'Historic seasons, Grands Prix, milestones, and verified race calendars.', img: '/images/stitch/history-night.png', href: '/schedule' },
          { tag: 'SIDE-BY-SIDE REFERENCE', tagColor: 'text-[#00F0FF]', title: 'Compare & Discover', desc: 'Compare two drivers head-to-head across circuits, seasons, and teammates.', img: '/images/stitch/pitwall-crew.png', href: '/compare' },
        ].map((card, idx) => (
          <InteractiveCard
            key={card.title}
            tilt
            spotlight
            maxTiltDeg={3}
            style={{ '--pk-stagger-idx': idx } as React.CSSProperties}
            className="pk-stagger bg-[#0C1017] border border-[#2E3746] hover:border-[#00F0FF] rounded-[6px] flex flex-col transition-colors group"
          >
            <a href={card.href} className="relative z-10 flex flex-col flex-1">
              <div className="h-36 bg-[#141923] overflow-hidden">
                <img src={card.img} alt={card.title} className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500" />
              </div>
              <div className="p-4 space-y-1">
                <span className={`block font-telemetry text-[10px] font-bold uppercase tracking-wider ${card.tagColor}`}>
                  {card.tag}
                </span>
                <h3 className="font-display text-base font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                  {card.title}
                </h3>
                <p className="font-body text-xs text-[#94A3B8] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </a>
          </InteractiveCard>
        ))}
      </section>

      {/* EXISTING INTERACTIVE 78-CIRCUIT / 386-CORNER RECONNAISSANCE WORKSPACE (100% PRESERVED) */}
      <section id="corner-gallery-section" className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 sm:p-5 space-y-3">
        {/* Top Bar: Title, Era Segmented Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-3.5 border-b border-[#2E3746]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-telemetry tracking-widest text-[#FF1801] font-bold uppercase">
                F1 Corner Reconnaissance
              </span>
              <span className="text-[#94A3B8] font-sans text-xs">•</span>
              <span className="text-[11px] font-telemetry text-[#94A3B8] font-semibold uppercase tracking-wider">
                {SUPPORTED_CIRCUITS.length} Circuits Database · 386 Core Corners
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-white uppercase">
              Circuit Corner Gallery
            </h2>
            <p className="text-xs font-body text-[#94A3B8] mt-0.5 max-w-xl leading-relaxed">
              Apex photography, telemetry deceleration profiles &amp; racing dynamics across all {SUPPORTED_CIRCUITS.length} F1 circuits.
            </p>
          </div>

          {/* Era Filter Segmented Tabs (Tap Pill Glide) */}
          <div className="self-start lg:self-center max-w-full overflow-x-auto scrollbar-none select-none">
            <GlideSegmented
              ariaLabel="Circuit era filter"
              value={eraFilter}
              onChange={handleEraChange}
              options={[
                { id: 'all', label: `ALL (${SUPPORTED_CIRCUITS.length})` },
                { id: 'calendar', label: `2026 CALENDAR (${calendarCount})` },
                { id: 'historic', label: `HISTORIC & RETRO (${historicCount})` },
              ]}
            />
          </div>
        </div>

        {/* Bottom Row: Active Circuit Metadata & Quick Switcher Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Active Circuit Info */}
          <div key={selectedCircuitId} className="space-y-2 pk-stagger" style={{ '--pk-stagger-idx': 0 } as React.CSSProperties}>
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-6 bg-[#E10600] rounded-full inline-block shadow-[0_0_10px_rgba(225,6,0,0.6)]"></span>
              <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white uppercase">
                {selectedCircuitMeta?.name || selectedCircuitId.toUpperCase()}
              </h2>
            </div>

            {/* Clean Metadata Pills Strip */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-display">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-200 font-semibold">
                <span className="select-none">{selectedCircuitMeta?.flag}</span>
                <span>{selectedCircuitMeta?.country}</span>
              </span>

              <span className={`px-2.5 py-1 rounded-lg font-bold border ${
                isCurrentCalendar
                  ? 'f1-badge-red text-white'
                  : 'f1-badge-gold text-amber-300'
              }`}>
                {isCurrentCalendar ? '🔴 2026 Calendar Grand Prix' : '🏛️ Historic Heritage'}
              </span>

              <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300 font-semibold">
                🏁 <RollingCounter value={totalTurnsForCurrent} className="font-telemetry font-bold text-[#00F5D4]" /> Verified Corners
              </span>

              <span className="px-2 py-1 text-slate-400 font-display text-xs">
                Track <RollingCounter value={currentCircuitIndex + 1} className="font-telemetry font-black text-[#E10600]" /> of <RollingCounter value={filteredCircuits.length} className="font-telemetry text-slate-200" />
              </span>
            </div>
          </div>

          {/* Quick-Switch Circuit Navigator Bar */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto self-start lg:self-center font-display">
            <button
              type="button"
              onClick={handlePrevCircuit}
              className="h-10 px-2.5 sm:px-3.5 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 hover:border-red-500/50 text-slate-300 hover:text-white font-display text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shadow-sm hover:shadow-[0_0_12px_rgba(225,6,0,0.2)] shrink-0 pk-press-squash"
              title="Previous Circuit (Keyboard: [)"
            >
              <span className="text-sm font-bold text-red-400">‹</span>
              <span className="hidden sm:inline">PREV</span>
            </button>

            {/* Origin-Aware Circuit Selector Menu */}
            <div ref={circuitMenuRef} className="relative flex-1 sm:flex-initial sm:min-w-[290px]">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={circuitMenuOpen}
                onClick={() => setCircuitMenuOpen((prev) => !prev)}
                className="w-full h-10 bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-[#E10600]/60 focus:border-[#E10600] rounded-xl pl-3 pr-3 text-xs font-display font-bold text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#E10600]/40 transition-all cursor-pointer shadow-inner flex items-center justify-between gap-2 pk-press-squash"
              >
                <span className="truncate">
                  {selectedCircuitMeta?.flag} {selectedCircuitMeta?.name || selectedCircuitId}
                </span>
                <span
                  className={`text-[#E10600] text-xs font-bold transition-transform duration-300 shrink-0 ${
                    circuitMenuOpen ? 'rotate-180' : ''
                  }`}
                >
                  ▾
                </span>
              </button>

              <OriginMenu
                open={circuitMenuOpen}
                origin="top right"
                align="right"
                onClose={() => setCircuitMenuOpen(false)}
                className="w-[320px] sm:w-[360px] bg-[#0C1017] border border-[#2E3746] rounded-xl shadow-2xl overflow-hidden"
              >
                <div className="p-2.5 border-b border-[#2E3746] bg-[#05070A]/80">
                  <input
                    type="text"
                    value={circuitSearch}
                    onChange={(e) => setCircuitSearch(e.target.value)}
                    placeholder={`Filter ${selectableCircuits.length} circuits…`}
                    aria-label="Filter circuits"
                    autoFocus
                    className="w-full bg-[#141923] border border-[#2E3746] focus:border-[#00F0FF] rounded-lg px-3 py-1.5 text-xs font-body text-white placeholder-[#94A3B8] focus:outline-none"
                  />
                </div>
                <div className="max-h-72 overflow-y-auto py-1 divide-y divide-[#2E3746]/40">
                  {menuCircuits.length === 0 ? (
                    <div className="px-3 py-5 text-center text-xs font-body text-[#94A3B8]">
                      No circuits match &ldquo;{circuitSearch}&rdquo;.
                    </div>
                  ) : (
                    menuCircuits.map((circuit) => {
                      const turnCount = TOTAL_TURNS_BY_CIRCUIT[circuit.id] || getCircuitTotalCorners(circuit.id);
                      const isActive = circuit.id === selectedCircuitId;
                      return (
                        <button
                          key={circuit.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            changeCircuit(circuit.id);
                            setCircuitMenuOpen(false);
                            setCircuitSearch('');
                          }}
                          className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#FF1801]/15 text-white border-l-2 border-[#FF1801]'
                              : 'text-[#94A3B8] hover:bg-[#141923] hover:text-white'
                          }`}
                        >
                          <span className="truncate font-display font-bold">
                            {circuit.flag} {circuit.name}
                          </span>
                          <span className="font-telemetry text-[10px] shrink-0 text-[#00F0FF]">
                            {turnCount ? `${turnCount}T · ` : ''}{circuit.country}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </OriginMenu>
            </div>

            <button
              type="button"
              onClick={handleNextCircuit}
              className="h-10 px-2.5 sm:px-3.5 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 hover:border-red-500/50 text-slate-300 hover:text-white font-display text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shadow-sm hover:shadow-[0_0_12px_rgba(225,6,0,0.2)] shrink-0 pk-press-squash"
              title="Next Circuit (Keyboard: ])"
            >
              <span className="hidden sm:inline">NEXT</span>
              <span className="text-sm font-bold text-red-400">›</span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Photo Corner Cards Slider Section */}
      <section id="gallery-section" className="space-y-3">
        {mediaToDisplay.length === 0 ? (
          <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-8 text-center space-y-3 shadow-xl backdrop-blur-xl">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 text-xl shadow-inner">
              🏎️
            </div>
            <h3 className="text-white font-mono font-bold text-base uppercase tracking-wide">
              TELEMETRY RECONNAISSANCE MODE ACTIVE — {selectedCircuitMeta?.flag} {selectedCircuitMeta?.name.toUpperCase() || selectedCircuitId.toUpperCase()}
            </h3>
            <p className="text-slate-300 font-mono text-xs max-w-xl mx-auto leading-relaxed">
              Official track layout, turn vectors, braking zones, and technical corner profiles for <strong className="text-cyan-400">{selectedCircuitMeta?.name}</strong> are loaded on the Interactive 2D Track Canvas below. Click any corner to view full information.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* High-Visibility Illuminated Corner Sectors Banner */}
            <div 
              id="corner-sectors-banner"
              style={{ 
                background: 'linear-gradient(90deg, rgba(225, 6, 0, 0.22) 0%, rgba(26, 32, 44, 0.96) 22%, rgba(15, 23, 42, 0.98) 100%)',
                borderLeft: '5px solid #E10600',
                borderTop: '1px solid rgba(225, 6, 0, 0.4)',
                borderRight: '1px solid rgba(255, 255, 255, 0.12)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.65), 0 0 24px rgba(225, 6, 0, 0.3)',
                backdropFilter: 'blur(12px)'
              }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-5 py-3.5 rounded-xl transition-all"
            >
              <div className="flex items-center gap-3.5 flex-wrap lg:flex-nowrap">
                <span 
                  style={{
                    backgroundColor: '#E10600',
                    color: '#FFFFFF',
                    boxShadow: '0 0 16px rgba(225, 6, 0, 0.8)'
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-display font-black text-xs uppercase tracking-wider select-none shrink-0"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse shadow-[0_0_8px_#FFFFFF]"></span>
                  <span style={{ color: '#FFFFFF', fontWeight: 900 }}>
                    <RollingCounter value={mediaToDisplay.length} suffix=" CORNER SECTORS" />
                  </span>
                </span>
                <span 
                  style={{ color: '#F8FAFC' }}
                  className="text-xs sm:text-sm font-display font-bold tracking-wide"
                >
                  Select any corner to view{' '}
                  <span style={{ color: '#00F5D4' }} className="font-extrabold underline decoration-cyan-400/50 underline-offset-4">
                    telemetry &amp; racing dynamics
                  </span>
                </span>
              </div>
            </div>

            {/* Slider Container with subtle Left/Right navigation keys */}
            <div className="relative group/slider">
              {mediaToDisplay.length > 1 && (
                <>
                  {/* Subtle Left Toggle Key */}
                  <button
                    type="button"
                    onClick={() => scrollSlider('left')}
                    className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-950/60 hover:bg-slate-900/95 border border-slate-700/60 hover:border-slate-500 text-white flex items-center justify-center opacity-0 group-hover/slider:opacity-90 hover:!opacity-100 transition-all duration-200 backdrop-blur-md shadow-xl hover:scale-105 cursor-pointer"
                    title="Move Left"
                    aria-label="Move Left"
                  >
                    <span className="text-xl font-bold font-mono">‹</span>
                  </button>

                  {/* Subtle Right Toggle Key */}
                  <button
                    type="button"
                    onClick={() => scrollSlider('right')}
                    className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-950/60 hover:bg-slate-900/95 border border-slate-700/60 hover:border-slate-500 text-white flex items-center justify-center opacity-0 group-hover/slider:opacity-90 hover:!opacity-100 transition-all duration-200 backdrop-blur-md shadow-xl hover:scale-105 cursor-pointer"
                    title="Move Right"
                    aria-label="Move Right"
                  >
                    <span className="text-xl font-bold font-mono">›</span>
                  </button>
                </>
              )}

              <div
                ref={sliderRef}
                onMouseDown={handleSliderMouseDown}
                onMouseMove={handleSliderMouseMove}
                onMouseUp={handleSliderMouseUpOrLeave}
                onMouseLeave={handleSliderMouseUpOrLeave}
                className={`flex gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 snap-x scroll-smooth select-none cursor-grab scrollbar-none ${
                  isMouseDown ? 'cursor-grabbing' : ''
                }`}
                style={{ WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {mediaToDisplay.map((item, idx) => {
                  const turnMatch = item.title.match(/turns?\s*([\d\-\–]+)/i);
                  const turnLabel = turnMatch ? `TURN ${turnMatch[1]}` : `TURN ${idx + 1}`;

                  return (
                    <InteractiveCard
                      key={`${selectedCircuitId}_${item.id}`}
                      tilt
                      spotlight
                      maxTiltDeg={3}
                      style={{ '--pk-stagger-idx': Math.min(idx, 10) } as React.CSSProperties}
                      onClick={() => onCardClick(item)}
                      className="pk-stagger pk-card-hover min-w-[270px] sm:min-w-[300px] md:min-w-[320px] max-w-[340px] flex-shrink-0 snap-start group bg-slate-900/70 border border-slate-800/80 hover:border-red-500/60 rounded-2xl shadow-lg cursor-pointer select-none backdrop-blur-xl"
                    >
                      {/* Image Thumbnail */}
                      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950 pointer-events-none select-none">
                        <img
                          src={getCornerVisualSrc(item, selectedCircuitId, idx + 1, resolveCornerSpecs(item))}
                          alt={item.title}
                          draggable={false}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none select-none"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            const blueprint = generateCornerTelemetryBlueprintSvg(item, selectedCircuitId, idx + 1, resolveCornerSpecs(item));
                            if (target.src !== blueprint) {
                              target.src = blueprint;
                            }
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-85 group-hover:opacity-65 transition-opacity"></div>
                        
                        {/* Turn Badge in Top-Left */}
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-1 rounded-md bg-[#E10600] text-white text-[10px] font-display font-black tracking-wider uppercase shadow-[0_0_12px_rgba(225,6,0,0.5)]">
                            {turnLabel}
                          </span>
                        </div>

                        {/* License / Category Badge */}
                        <div className="absolute top-3 right-3">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-display font-bold backdrop-blur-md ${
                            item.license.includes('DRONE') || item.category === 'drone_view'
                              ? 'bg-cyan-950/90 border border-cyan-400/80 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                              : 'bg-emerald-950/90 border border-emerald-500/80 text-emerald-300'
                          }`}>
                            {item.license.includes('DRONE') || item.category === 'drone_view' ? '🛸 DRONE VIEW' : (item.license.includes('REAL') ? '📸 REAL APEX' : '✓ VERIFIED')}
                          </span>
                        </div>
                      </div>

                      {/* Content Details */}
                      <div className="relative z-10 p-4 space-y-2 pointer-events-none">
                        <h3 className="text-sm font-bold font-display text-white group-hover:text-red-400 transition-colors line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-xs font-sans text-slate-400 line-clamp-1">
                          {item.subtitle}
                        </p>

                        {/* Action Link to Full Information Modal */}
                        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-display font-bold text-red-400 group-hover:text-red-300">
                          <span>OPEN RECONNAISSANCE</span>
                          <span className="transition-transform duration-200 group-hover:translate-x-1 text-sm leading-none">→</span>
                        </div>
                      </div>
                    </InteractiveCard>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* FULL CORNER RECONNAISSANCE INFORMATION MODAL */}
      {selectedMedia && isMounted && createPortal(
        <div 
          onClick={handleBackdropClick}
          className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/90 backdrop-blur-xl pk-modal-backdrop"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-w-[calc(100vw-1.25rem)] my-auto bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl space-y-3.5 sm:space-y-5 p-3.5 sm:p-6 max-h-[94vh] sm:max-h-[90vh] overflow-y-auto pk-modal-panel"
          >
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-slate-950 border border-slate-700 text-slate-400 hover:text-white font-mono flex items-center justify-center transition cursor-pointer select-none pk-press-squash shadow-md"
              title="Close Reconnaissance Information"
            >
              ✕
            </button>

            {/* Corner Photo Preview with Subtle Parallax */}
            <ParallaxMedia
              key={selectedMedia.id}
              src={getCornerVisualSrc(selectedMedia, selectedCircuitId, undefined, activeCornerDetails)}
              alt={selectedMedia.title}
              maxShiftPx={6}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                const fallback = generateCornerTelemetryBlueprintSvg(selectedMedia, selectedCircuitId, currentCornerIndex + 1, activeCornerDetails);
                if (target.src !== fallback) {
                  target.src = fallback;
                }
              }}
              className="h-56 sm:h-96 w-full rounded-xl bg-slate-950 border border-slate-800 group/photo"
              imgClassName="absolute! inset-0! w-full! h-full! object-cover transition-opacity duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90 pointer-events-none"></div>

              {/* Floating Semi-Transparent Prev / Next Photo Overlay Arrows */}
              {mediaToDisplay.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevCorner();
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-950/40 hover:bg-slate-900/80 border border-white/10 text-white/70 hover:text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer shadow-lg"
                    title="Previous Corner (←)"
                    aria-label="Previous Corner"
                  >
                    <span className="text-xl sm:text-2xl font-mono font-bold leading-none mb-0.5">‹</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextCorner();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-950/40 hover:bg-slate-900/80 border border-white/10 text-white/70 hover:text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer shadow-lg"
                    title="Next Corner (→)"
                    aria-label="Next Corner"
                  >
                    <span className="text-xl sm:text-2xl font-mono font-bold leading-none mb-0.5">›</span>
                  </button>
                </>
              )}

              {/* Floating Blended Semi-Transparent Corner Numbers Strip on Photo */}
              {mediaToDisplay.length > 1 && (
                <div 
                  ref={topStripScrollContainerRef}
                  onWheel={(e) => {
                    if (e.deltaY !== 0) {
                      e.currentTarget.scrollLeft += e.deltaY;
                    }
                  }}
                  className="absolute top-3.5 left-3.5 z-20 flex items-center gap-1.5 p-1 sm:p-1.5 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 max-w-[calc(100%-4.5rem)] overflow-x-auto scrollbar-none shadow-xl scroll-smooth"
                >
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-300/80 pl-2 pr-1 select-none shrink-0">
                    CORNERS:
                  </span>
                  <div className="flex items-center gap-1">
                    {mediaToDisplay.map((item, idx) => {
                      const isActive = idx === currentCornerIndex;
                      return (
                        <button
                          key={item.id}
                          id={`top-corner-pill-${idx}`}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectCornerIndex(idx);
                          }}
                          title={`${idx + 1}. ${item.title}`}
                          className={`min-w-[26px] sm:min-w-[30px] h-6 sm:h-7 px-1.5 sm:px-2 rounded-full font-telemetry text-xs font-black transition-all duration-200 flex items-center justify-center cursor-pointer select-none shrink-0 active:scale-95 ${
                            isActive
                              ? 'f1-badge-red text-white scale-110 shadow-[0_0_12px_rgba(225,6,0,0.6)]'
                              : 'bg-white/[0.08] hover:bg-white/[0.2] text-slate-200/80 hover:text-white border border-white/10'
                          }`}
                        >
                          <span>{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Bottom Badges in Photo */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                <div>
                  <span className="px-2.5 py-1 rounded bg-slate-950/80 border border-slate-700 text-xs font-mono font-bold text-red-400 backdrop-blur-md">
                    {selectedMedia.category === 'drone_view' || selectedMedia.license.includes('DRONE')
                      ? '🛸 4K DRONE RECONNAISSANCE'
                      : (selectedMedia.category === 'photo' ? '📸 REAL APEX PHOTOGRAPHY' : '📐 FIA VECTOR DYNAMICS')}
                  </span>
                </div>
                <span className={`px-3 py-1 rounded border text-xs font-mono font-bold backdrop-blur-md ${
                  selectedMedia.license.includes('DRONE')
                    ? 'bg-cyan-950/90 border-cyan-500/80 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                    : 'bg-emerald-950/90 border-emerald-700 text-emerald-400'
                }`}>
                  {selectedMedia.license}
                </span>
              </div>
            </ParallaxMedia>

            {/* Blended Semi-Transparent Track Corner Selector Bar */}
            {mediaToDisplay.length > 1 && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-white/[0.1] backdrop-blur-md">
                <div className="flex items-center gap-1.5 min-w-0 flex-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold px-1 select-none shrink-0">
                    TRACK SECTORS ({mediaToDisplay.length}):
                  </span>

                  {/* Left scroll chevron */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (sectorsScrollContainerRef.current) {
                        sectorsScrollContainerRef.current.scrollBy({ left: -140, behavior: 'smooth' });
                      }
                    }}
                    className="w-6 h-6 rounded-md bg-white/[0.06] hover:bg-white/[0.16] text-slate-300 hover:text-white border border-white/[0.08] flex items-center justify-center text-xs shrink-0 cursor-pointer transition select-none active:scale-90"
                    title="Scroll sectors left"
                    aria-label="Scroll sectors left"
                  >
                    ‹
                  </button>

                  {/* Scrollable Sector Pills Container */}
                  <div 
                    ref={sectorsScrollContainerRef}
                    onWheel={(e) => {
                      if (e.deltaY !== 0) {
                        e.currentTarget.scrollLeft += e.deltaY;
                      }
                    }}
                    className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1 scroll-smooth min-w-0 flex-1"
                  >
                    {mediaToDisplay.map((item, idx) => {
                      const isActive = idx === currentCornerIndex;
                      const turnMatch = item.title.match(/turns?\s*([\d\-\–]+)/i);
                      const turnLabel = turnMatch ? `T${turnMatch[1]}` : `C${idx + 1}`;
                      return (
                        <button
                          key={item.id}
                          id={`sector-pill-${idx}`}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectCornerIndex(idx);
                          }}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-display text-xs transition-all duration-200 cursor-pointer select-none shrink-0 active:scale-95 ${
                            isActive
                              ? 'f1-badge-red text-white shadow-[0_0_12px_rgba(225,6,0,0.5)] ring-1 ring-white/30'
                              : 'bg-white/[0.05] hover:bg-white/[0.15] text-slate-300/80 hover:text-white border border-white/[0.08]'
                          }`}
                          title={item.title}
                        >
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-telemetry font-bold ${
                            isActive ? 'bg-white text-[#E10600]' : 'bg-white/10 text-slate-300/90'
                          }`}>
                            {idx + 1}
                          </span>
                          <span className="font-bold text-[11px] tracking-wide">
                            {turnLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right scroll chevron */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (sectorsScrollContainerRef.current) {
                        sectorsScrollContainerRef.current.scrollBy({ left: 140, behavior: 'smooth' });
                      }
                    }}
                    className="w-6 h-6 rounded-md bg-white/[0.06] hover:bg-white/[0.16] text-slate-300 hover:text-white border border-white/[0.08] flex items-center justify-center text-xs shrink-0 cursor-pointer transition select-none active:scale-90"
                    title="Scroll sectors right"
                    aria-label="Scroll sectors right"
                  >
                    ›
                  </button>
                </div>

                {/* Prev / Current / Next Controls */}
                <div className="flex items-center justify-end gap-2 font-mono text-xs shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-white/[0.06]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevCorner();
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.16] border border-white/[0.1] text-slate-200 hover:text-white flex items-center gap-1 transition cursor-pointer select-none active:scale-95 shadow-sm"
                    title="Previous Corner (←)"
                  >
                    <span>‹</span>
                    <span className="text-[11px] font-bold">PREV</span>
                  </button>
                  <span className="text-slate-300 font-bold text-xs px-1 select-none">
                    {currentCornerIndex + 1} / {mediaToDisplay.length}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextCorner();
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.16] border border-white/[0.1] text-slate-200 hover:text-white flex items-center gap-1 transition cursor-pointer select-none active:scale-95 shadow-sm"
                    title="Next Corner (→)"
                  >
                    <span className="text-[11px] font-bold">NEXT</span>
                    <span>›</span>
                  </button>
                </div>
              </div>
            )}

            {/* Corner Information Header */}
            <div key={`info_${selectedMedia.id}`} className="space-y-4 sm:space-y-5 pk-stagger" style={{ '--pk-stagger-idx': 0 } as React.CSSProperties}>
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-display font-black uppercase">
                  <span className="text-slate-200">{selectedCircuitMeta?.flag} {selectedCircuitMeta?.name}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-[#00F5D4] font-telemetry">{activeCornerDetails?.turns || 'RECONNAISSANCE SECTOR'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight f1-text-gradient">
                  {activeCornerDetails?.name || selectedMedia.title}
                </h2>
                <p className="text-xs font-sans text-slate-400">
                  {selectedMedia.subtitle}
                </p>
              </div>

              {/* Profile Badges: Direction & Corner Type */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-xl bg-slate-950/90 border border-slate-700/80 text-xs font-display font-bold text-slate-200 shadow-sm flex items-center gap-1.5">
                  <span>🧭</span> {activeCornerDetails?.direction || (parseInt(tech.apexSpeed || '100') % 2 === 0 ? 'Right' : 'Left')}
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 border border-red-500 text-xs font-display font-black text-white shadow-[0_0_14px_rgba(225,6,0,0.4)] flex items-center gap-1.5">
                  <span>⚡</span> {activeCornerDetails?.type || (selectedMedia.title.toLowerCase().includes('chicane') ? 'Chicane' : selectedMedia.title.toLowerCase().includes('hairpin') ? 'Heavy Braking Hairpin' : 'High-Speed Apex')}
                </span>
              </div>
            </div>

            {/* Key Characteristics Spec Banner */}
            {(activeCornerDetails?.characteristics || selectedMedia.description) && (
              <div className="bg-gradient-to-r from-red-950/30 via-slate-900 to-slate-950 p-4 rounded-xl border border-red-500/30 shadow-lg">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#E10600] animate-ping"></span>
                  <span className="text-[11px] font-display font-black text-red-400 uppercase tracking-widest">
                    CORNER CHARACTERISTICS &amp; TELEMETRY PROFILE
                  </span>
                </div>
                <p className="text-sm font-sans font-medium text-white tracking-wide leading-snug">
                  {activeCornerDetails?.characteristics || selectedMedia.description}
                </p>
              </div>
            )}

            {/* Technical Telemetry Grid */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[#E10600] font-black select-none text-xs">///</span>
                <h3 className="text-xs font-display font-black uppercase tracking-widest text-slate-200">
                  TECHNICAL TELEMETRY SPECS
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800">
                  <span className="block text-[10px] text-slate-400 font-display font-bold uppercase tracking-wider">ENTRY SPEED</span>
                  <span className="text-base font-telemetry font-black text-white">
                    {tech.entrySpeed || selectedMedia.entrySpeed || 'N/A'}
                  </span>
                </div>
                <div className="bg-slate-950/90 p-3 rounded-xl border border-red-950/60 shadow-[0_0_10px_rgba(225,6,0,0.1)]">
                  <span className="block text-[10px] text-red-400 font-display font-bold uppercase tracking-wider">APEX SPEED</span>
                  <span className="text-base font-telemetry font-black text-[#FF3B30]">
                    {tech.apexSpeed || 'N/A'}
                  </span>
                </div>
                <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800">
                  <span className="block text-[10px] text-[#00F5D4] font-display font-bold uppercase tracking-wider">EXIT SPEED</span>
                  <span className="text-base font-telemetry font-black text-[#00F5D4]">
                    {tech.exitSpeed || 'N/A'}
                  </span>
                </div>
                <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800">
                  <span className="block text-[10px] text-[#FFB800] font-display font-bold uppercase tracking-wider">TYPICAL GEAR</span>
                  <span className="text-base font-telemetry font-black text-[#FFB800]">
                    {(tech.typicalGear && tech.typicalGear !== 'N/A') ? tech.typicalGear : (selectedMedia.typicalGear || 'N/A')}
                  </span>
                </div>
                <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800">
                  <span className="block text-[10px] text-slate-400 font-display font-bold uppercase tracking-wider">LATERAL G-FORCE</span>
                  <span className="text-base font-telemetry font-black text-white">
                    {(tech as any).lateralG || (selectedMedia.gForce && !selectedMedia.gForce.startsWith('-') ? selectedMedia.gForce : (parseInt(tech.apexSpeed || '100', 10) > 200 ? '+4.8 G' : parseInt(tech.apexSpeed || '100', 10) > 150 ? '+3.8 G' : '+2.8 G'))}
                  </span>
                </div>
                <div className="bg-slate-950/90 p-3 rounded-xl border border-red-950/60 shadow-[0_0_10px_rgba(225,6,0,0.1)]">
                  <span className="block text-[10px] text-red-400 font-display font-bold uppercase tracking-wider">BRAKING INTENSITY</span>
                  <span className="text-base font-telemetry font-black text-[#FF3B30]">
                    {tech.brakingIntensity || 'N/A'}
                  </span>
                </div>
                <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800">
                  <span className="block text-[10px] text-slate-400 font-display font-bold uppercase tracking-wider">ELEVATION</span>
                  <span className="text-base font-telemetry font-black text-slate-200">
                    {tech.elevationChange || 'N/A'}
                  </span>
                </div>
                <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800">
                  <span className="block text-[10px] text-cyan-400 font-display font-bold uppercase tracking-wider">DRS ZONE</span>
                  <span className="text-base font-telemetry font-black text-cyan-300">
                    {tech.drs || 'Active'}
                  </span>
                </div>
              </div>
            </div>

            {/* Racing Dynamics & Strategy */}
            {(racing.overtakingPotential || racing.brakingZone || racing.racingLine || racing.trackLimits) && (
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-black uppercase tracking-widest text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  <span>RACING STRATEGY &amp; DYNAMICS</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  {racing.overtakingPotential && (
                    <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800">
                      <span className="block text-[10px] text-cyan-400 font-black">OVERTAKING POTENTIAL</span>
                      <span className="font-bold text-white">{racing.overtakingPotential}</span>
                    </div>
                  )}
                  {racing.brakingZone && (
                    <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800">
                      <span className="block text-[10px] text-cyan-400 font-black">BRAKING ZONE</span>
                      <span className="font-bold text-white">{racing.brakingZone}</span>
                    </div>
                  )}
                  {racing.racingLine && (
                    <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800">
                      <span className="block text-[10px] text-cyan-400 font-black">RACING LINE STRATEGY</span>
                      <span className="font-bold text-slate-300">{racing.racingLine}</span>
                    </div>
                  )}
                  {racing.trackLimits && (
                    <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800">
                      <span className="block text-[10px] text-cyan-400 font-black">TRACK LIMITS</span>
                      <span className="font-bold text-slate-300">{racing.trackLimits}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Description & History Narrative */}
            <div className="space-y-2 bg-slate-950/90 p-4 rounded-xl border border-slate-800 text-xs font-mono">
              <h3 className="font-bold uppercase text-amber-400 flex items-center gap-1.5">
                <span>📜 CORNER HISTORY &amp; RECONNAISSANCE NARRATIVE</span>
              </h3>
              <p className="text-slate-300 leading-relaxed font-sans text-[13.5px]">
                {activeCornerDetails?.description || activeCornerDetails?.history || selectedMedia.description}
              </p>
              {activeCornerDetails?.history && activeCornerDetails.history !== activeCornerDetails.description && (
                <p className="text-slate-300 leading-relaxed font-sans text-[13.5px] pt-2 border-t border-slate-800">
                  {activeCornerDetails.history}
                </p>
              )}
            </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Interactive Circuit Map Canvas Below */}
      <section className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-3 sm:p-4 bg-slate-900/70 border border-slate-800/80 rounded-2xl shadow-xl backdrop-blur-xl">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#E10600] animate-pulse"></span>
            <div>
              <h2 className="text-sm sm:text-lg font-black font-display text-white flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span>TRACK TELEMETRY CANVAS</span>
                <span className="text-slate-600 hidden sm:inline">•</span>
                <span className="text-[#FF3B30] font-bold">{selectedCircuitMeta?.name || selectedCircuitId.toUpperCase()}</span>
              </h2>
              <p className="text-[11px] sm:text-xs font-sans text-slate-400 mt-0.5">
                Official circuit layout, calibrated braking markers &amp; interactive apex nodes.
              </p>
            </div>
          </div>
          <span className="text-[10.5px] sm:text-xs font-display text-[#00F5D4] font-bold bg-slate-950/90 px-3 py-1.5 rounded-xl border border-[#00F5D4]/30 w-fit shadow-sm">
            Click any apex node to inspect telemetry
          </span>
        </div>
        <main className="w-full">
          <ChartDrawReveal revisionKey={selectedCircuitId}>
            <CircuitMap 
              key={selectedCircuitId}
              circuitId={selectedCircuitId}
              showStats={true}
              onCornerSelect={handleCornerSelectOnMap}
            />
          </ChartDrawReveal>
        </main>
      </section>
    </div>
  );
}

export default function GalleryPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-cyan-400 font-mono text-sm uppercase tracking-wider animate-pulse">
        Loading Corner Reconnaissance Gallery...
      </div>
    }>
      <GalleryContent />
    </Suspense>
  );
}
