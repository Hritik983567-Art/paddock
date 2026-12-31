'use client';

import React, { useEffect, useRef, useState, useCallback, useId } from 'react';
import { Icon } from './Icon';

// ==============================================================================
// PADDOCK HYBRID MOTION SYSTEM (ZERO EXTERNAL DEPENDENCIES)
// GPU-composited transform/opacity motion with cinematic slow easing,
// strict pointer:fine (touch-disabled) guards, and prefers-reduced-motion support.
// ==============================================================================

export const MOTION_TIMING = {
  pageTransitionMs: 580,
  pillGlideMs: 500,
  menuOpenMs: 380,
  cardEntranceMs: 500,
  toggleSquashMs: 300,
  buttonPressMs: 180,
  chartDrawMs: 820,
  progressRingMs: 840,
  toastEnterMs: 400,
  easeCinematic: 'cubic-bezier(0.22, 1, 0.36, 1)',
  easeMenu: 'cubic-bezier(0.16, 1, 0.3, 1)',
  easeSpring: 'cubic-bezier(0.22, 1.35, 0.36, 1)',
} as const;

/** Detects prefers-reduced-motion safely across SSR and client. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);
  return reduced;
}

/** Detects fine pointer (mouse/trackpad) even on touchscreen Windows laptops. */
export function useCanHoverFine(): boolean {
  const [fine, setFine] = useState(true);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    setFine(mq.matches);
    const handler = (e: MediaQueryListEvent) => setFine(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);
  return fine;
}

// ==============================================================================
// 1. PAGE TRANSITION (550-650ms subtle cinematic reveal keyed on route)
// ==============================================================================

export function PageTransition({
  routeKey,
  children,
}: {
  routeKey: string;
  children: React.ReactNode;
}) {
  return (
    <div key={routeKey} className="pk-page-enter">
      {children}
    </div>
  );
}

// ==============================================================================
// 2. TAP PILL GLIDE (Measured sliding indicator for nav bars & segmented tabs)
// ==============================================================================

export function useGlideIndicator(activeKey: string) {
  const [containerEl, setContainerEl] = useState<HTMLElement | null>(null);
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const [style, setStyle] = useState<{ x: number; width: number; ready: boolean; animated: boolean }>({
    x: 0,
    width: 0,
    ready: false,
    animated: false,
  });
  const hasMountedRef = useRef(false);

  const setContainerRef = useCallback((el: HTMLElement | null) => {
    setContainerEl((prev) => (prev === el ? prev : el));
  }, []);

  const measure = useCallback(() => {
    const activeEl = itemRefs.current.get(activeKey);
    if (!containerEl || !activeEl) return;
    const x = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;
    if (width <= 0) return;
    setStyle((prev) => {
      if (prev.ready && prev.x === x && prev.width === width) return prev;
      return {
        x,
        width,
        ready: true,
        animated: hasMountedRef.current && prev.ready,
      };
    });
    hasMountedRef.current = true;
  }, [containerEl, activeKey]);

  const registerItem = useCallback(
    (key: string) => (el: HTMLElement | null) => {
      if (el) {
        itemRefs.current.set(key, el);
        if (key === activeKey) {
          requestAnimationFrame(measure);
        }
      } else {
        itemRefs.current.delete(key);
      }
    },
    [activeKey, measure]
  );

  useEffect(() => {
    if (!containerEl) return;
    const id = requestAnimationFrame(measure);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(containerEl);
    }
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(id);
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [containerEl, measure]);

  return { containerRef: setContainerRef, registerItem, style };
}

export interface SegmentedOption<T extends string> {
  id: T;
  label: string;
  icon?: string;
}

export function GlideSegmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'Tabs',
  className = '',
  indicatorClassName = 'bg-[#0C1017] border border-[#FF1801]/65 shadow-[inset_0_-2px_0_#FF1801]',
}: {
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
  className?: string;
  indicatorClassName?: string;
}) {
  const { containerRef, registerItem, style } = useGlideIndicator(value);

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex items-center bg-[#141923] border border-[#2E3746] rounded-[6px] p-1 gap-1 ${className}`}
    >
      {style.ready && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1 bottom-1 left-0 rounded-[4px] ${indicatorClassName} ${
            style.animated ? 'pk-pill-glide' : ''
          }`}
          style={{
            transform: `translate3d(${style.x}px, 0, 0)`,
            width: `${style.width}px`,
          }}
        />
      )}
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={registerItem(opt.id)}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[4px] font-label text-xs font-semibold whitespace-nowrap transition-colors duration-300 cursor-pointer pk-press-squash focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00F0FF] ${
              active ? 'text-white' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            {opt.icon && <Icon name={opt.icon} size={15} />}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ==============================================================================
// 3. ORIGIN-AWARE MENU (350-450ms scale/opacity expanding from trigger origin)
// ==============================================================================

export function OriginMenu({
  open,
  origin = 'top right',
  align = 'right',
  onClose,
  className = '',
  children,
}: {
  open: boolean;
  origin?: string;
  align?: 'left' | 'right';
  onClose?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [resolvedAlign, setResolvedAlign] = useState<'left' | 'right'>(align);

  useEffect(() => {
    setResolvedAlign(align);
  }, [align]);

  useEffect(() => {
    if (!open) return;
    const adjustEdge = () => {
      const el = menuRef.current;
      if (!el || typeof window === 'undefined') return;
      const rect = el.getBoundingClientRect();
      const vw = window.innerWidth;
      if (rect.left < 8 && resolvedAlign === 'right') {
        setResolvedAlign('left');
      } else if (rect.right > vw - 8 && resolvedAlign === 'left') {
        setResolvedAlign('right');
      }
    };
    const id = requestAnimationFrame(adjustEdge);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', adjustEdge);
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', adjustEdge);
    };
  }, [open, onClose, resolvedAlign]);

  if (!open) return null;

  const computedOrigin =
    resolvedAlign === 'left'
      ? origin.replace('right', 'left')
      : origin.replace('left', 'right');

  return (
    <div
      ref={menuRef}
      role="menu"
      style={{ transformOrigin: computedOrigin }}
      className={`absolute ${resolvedAlign === 'right' ? 'right-0' : 'left-0'} mt-2 max-w-[calc(100vw-1.5rem)] z-50 pk-origin-menu ${className}`}
    >
      {children}
    </div>
  );
}

// ==============================================================================
// 4. MAGNETIC BUTTON + PRESS SQUASH (Spring return; disabled on touch/reduced)
// ==============================================================================

export function MagneticButton({
  children,
  strength = 0.28,
  maxOffset = 8,
  className = '',
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  strength?: number;
  maxOffset?: number;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const canHover = useCanHoverFine();
  const active = !reduced && canHover;

  useEffect(() => () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const tx = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
    const ty = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (ref.current) {
        ref.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      }
    });
  };

  const handleLeave = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`pk-magnetic pk-press-squash ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Magnetic anchor wrapper for primary navigation links (e.g., Explore Circuit / Hero CTA). */
export function MagneticLink({
  href,
  children,
  strength = 0.28,
  maxOffset = 8,
  className = '',
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  strength?: number;
  maxOffset?: number;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const canHover = useCanHoverFine();
  const active = !reduced && canHover;

  useEffect(() => () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const tx = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
    const ty = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (ref.current) {
        ref.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      }
    });
  };

  const handleLeave = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (ref.current) ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`pk-magnetic pk-press-squash ${className}`}
    >
      {children}
    </a>
  );
}

// ==============================================================================
// 5. BUTTON-TO-PROGRESS (IDLE -> PRESSED -> LOADING -> SUCCESS / ERROR)
// Never simulates progress or fake success: strictly reflects caller's `status`.
// ==============================================================================

export type ProgressButtonStatus = 'idle' | 'loading' | 'success' | 'error';

export function ProgressButton({
  status = 'idle',
  idleLabel,
  loadingLabel = 'Saving…',
  successLabel = 'Saved',
  errorLabel = 'Failed',
  className = '',
  disabled,
  type = 'button',
  onClick,
  icon,
}: {
  status: ProgressButtonStatus;
  idleLabel: React.ReactNode;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  icon?: string;
}) {
  const isBusy = status === 'loading';
  const stateStyle: React.CSSProperties | undefined =
    status === 'success'
      ? { backgroundColor: '#00FF9C', color: '#05070A', borderColor: '#00FF9C' }
      : status === 'error'
      ? { backgroundColor: '#FF1801', color: '#FFFFFF', borderColor: '#FF1801' }
      : undefined;

  return (
    <button
      type={type}
      disabled={disabled || isBusy}
      aria-busy={isBusy}
      aria-live="polite"
      onClick={onClick}
      style={stateStyle}
      className={`inline-flex items-center justify-center gap-2 transition-[background-color,color,border-color,opacity,transform] duration-300 pk-press-squash disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${className}`}
    >
      {status === 'loading' && (
        <span
          aria-hidden="true"
          className="w-3.5 h-3.5 rounded-full border-2 border-current border-t-transparent animate-spin shrink-0"
        />
      )}
      {status === 'success' && <Icon name="check_circle" size={16} />}
      {status === 'error' && <Icon name="error" size={16} />}
      {status === 'idle' && icon && <Icon name={icon} size={16} />}
      <span>
        {status === 'loading'
          ? loadingLabel
          : status === 'success'
          ? successLabel
          : status === 'error'
          ? errorLabel
          : idleLabel}
      </span>
    </button>
  );
}

// ==============================================================================
// 6. INTERACTIVE CARD (VELOCITY TILT + CURSOR SPOTLIGHT)
// Clipped radial light + subtle <=4deg perspective tilt (disabled on touch/reduced).
// ==============================================================================

export function InteractiveCard({
  children,
  tilt = false,
  spotlight = true,
  maxTiltDeg = 4.5,
  className = '',
  style,
  onClick,
}: {
  children: React.ReactNode;
  tilt?: boolean;
  spotlight?: boolean;
  maxTiltDeg?: number;
  className?: string;
  style?: React.CSSProperties;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const canHover = useCanHoverFine();
  const enabled = !reduced && canHover && (tilt || spotlight);

  useEffect(() => () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const clampedX = Math.max(0, Math.min(1, px));
    const clampedY = Math.max(0, Math.min(1, py));

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      if (spotlight) {
        el.style.setProperty('--pk-spot-x', `${(clampedX * 100).toFixed(1)}%`);
        el.style.setProperty('--pk-spot-y', `${(clampedY * 100).toFixed(1)}%`);
        el.style.setProperty('--pk-spot-o', '1');
      }
      if (tilt) {
        const rx = (0.5 - clampedY) * (maxTiltDeg * 2);
        const ry = (clampedX - 0.5) * (maxTiltDeg * 2);
        el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
    });
  };

  const handleLeave = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    const el = ref.current;
    if (!el) return;
    if (spotlight) el.style.setProperty('--pk-spot-o', '0');
    if (tilt) el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={`relative overflow-hidden ${tilt ? 'pk-tilt-card' : ''} ${spotlight ? 'pk-spotlight-card' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

// ==============================================================================
// 7. IMAGE PARALLAX (Subtle pointer-reactive depth inside clipped frame)
// ==============================================================================

export function ParallaxMedia({
  src,
  alt,
  className = '',
  imgClassName = '',
  maxShiftPx = 7,
  onError,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  maxShiftPx?: number;
  onError?: React.ReactEventHandler<HTMLImageElement>;
  children?: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const canHover = useCanHoverFine();
  const active = !reduced && canHover;

  useEffect(() => () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!active || !wrapRef.current || !imgRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * -2 * maxShiftPx;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * -2 * maxShiftPx;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(1.06)`;
      }
    });
  };

  const handleLeave = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (imgRef.current) {
      imgRef.current.style.transform = 'translate3d(0px, 0px, 0) scale(1.02)';
    }
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden ${className}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onError={onError}
        className={`w-full h-full object-cover pk-parallax-img ${imgClassName}`}
      />
      {children}
    </div>
  );
}

// ==============================================================================
// 8. TOGGLE SQUASH (250-350ms spring knob compression & stretch; zero delay)
// ==============================================================================

export function SquashToggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className = '',
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}) {
  const id = useId();
  const [squashing, setSquashing] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const handleToggle = () => {
    if (disabled) return;
    setSquashing(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSquashing(false), MOTION_TIMING.toggleSquashMs);
    // Fire immediately with zero artificial delay
    onChange(!checked);
  };

  return (
    <div className={`flex items-center justify-between gap-3 ${className}`}>
      <div className="min-w-0">
        <label htmlFor={id} className="block font-label text-xs font-semibold text-white cursor-pointer">
          {label}
        </label>
        {description && (
          <p className="font-body text-[11px] text-[#94A3B8] mt-0.5 leading-snug">{description}</p>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={handleToggle}
        className={`relative shrink-0 w-11 h-6 rounded-full border transition-colors duration-300 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00F0FF] disabled:opacity-50 ${
          checked
            ? 'bg-[#FF1801] border-[#FF1801]'
            : 'bg-[#141923] border-[#2E3746]'
        }`}
      >
        <span
          aria-hidden="true"
          className={`block w-4 h-4 pk-toggle-knob ${
            checked ? 'translate-x-[22px]' : 'translate-x-[3px]'
          }`}
        >
          <span
            className={`block w-full h-full rounded-full bg-white shadow-sm ${
              squashing ? 'pk-toggle-squash' : ''
            }`}
          />
        </span>
      </button>
    </div>
  );
}

// ==============================================================================
// 9. ROLLING COUNTER (Animates strictly between authentic numeric values)
// ==============================================================================

export function RollingCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 680,
  startFromZero = false,
  fallback = '—',
  className = '',
}: {
  value: number | null | undefined;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  startFromZero?: boolean;
  fallback?: string;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const isValid = typeof value === 'number' && Number.isFinite(value);
  const [display, setDisplay] = useState<number>(isValid && !startFromZero ? (value as number) : 0);
  const prevRef = useRef<number | null>(startFromZero ? 0 : isValid ? (value as number) : null);

  useEffect(() => {
    if (!isValid) {
      prevRef.current = null;
      return;
    }
    const target = value as number;
    const startVal = prevRef.current ?? target;
    if (reduced || startVal === target) {
      setDisplay(target);
      prevRef.current = target;
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(startVal + (target - startVal) * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        prevRef.current = target;
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value, isValid, durationMs, reduced]);

  if (!isValid) {
    return <span className={`tabular-nums ${className}`}>{fallback}</span>;
  }

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

// ==============================================================================
// 10. CHART DRAW REVEAL (700-1000ms progressive clip-path reveal on dataset change)
// ==============================================================================

export function ChartDrawReveal({
  revisionKey,
  className = '',
  children,
}: {
  revisionKey: string | number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div key={revisionKey} className={`pk-chart-draw ${className}`}>
      {children}
    </div>
  );
}

// ==============================================================================
// 11. PROGRESS RING (Animates SVG arc to real value; honest "—" when null)
// ==============================================================================

export function ProgressRing({
  value,
  max = 100,
  size = 56,
  strokeWidth = 4.5,
  color = '#00F0FF',
  trackColor = '#2E3746',
  label,
  sublabel,
}: {
  value: number | null | undefined;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  sublabel?: string;
}) {
  const isValid = typeof value === 'number' && Number.isFinite(value) && max > 0;
  const pct = isValid ? Math.max(0, Math.min(1, (value as number) / max)) : 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct);

  return (
    <div className="inline-flex flex-col items-center gap-1 shrink-0">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth={strokeWidth}
          />
          {isValid && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="pk-progress-ring-arc"
            />
          )}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-telemetry text-[11px] font-bold text-white tabular-nums">
          {label ?? (isValid ? `${Math.round(pct * 100)}%` : '—')}
        </div>
      </div>
      {sublabel && (
        <span className="font-label text-[10px] text-[#94A3B8] uppercase tracking-wider">
          {sublabel}
        </span>
      )}
    </div>
  );
}
