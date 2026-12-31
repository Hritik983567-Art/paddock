import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const root = path.resolve(__dirname, '..');

describe('Paddock Hybrid Motion System Verification', () => {
  it('installs zero external animation libraries in package.json', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    const allDeps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
    expect(allDeps['framer-motion']).toBeUndefined();
    expect(allDeps['gsap']).toBeUndefined();
    expect(allDeps['react-spring']).toBeUndefined();
    expect(allDeps['@react-spring/web']).toBeUndefined();
    expect(allDeps['animejs']).toBeUndefined();
    expect(allDeps['motion']).toBeUndefined();
  });

  it('defines GPU-composited motion classes and prefers-reduced-motion rules in globals.css', () => {
    const css = fs.readFileSync(path.join(root, 'app/globals.css'), 'utf8');
    for (const cls of [
      '.pk-page-enter',
      '.pk-pill-glide',
      '.pk-origin-menu',
      '.pk-magnetic',
      '.pk-press-squash',
      '.pk-tilt-card',
      '.pk-spotlight-card::before',
      '.pk-parallax-img',
      '.pk-toggle-knob',
      '.pk-toggle-squash',
      '.pk-chart-draw',
      '.pk-progress-ring-arc',
      '.pk-spring-toast',
      '.pk-stagger',
      '.pk-modal-backdrop',
      '.pk-modal-panel',
    ]) {
      expect(css).toContain(cls);
    }
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  });

  it('Motion.tsx guards cursor effects for touch devices and reduced motion, and cleans up rAF/listeners', () => {
    const src = fs.readFileSync(path.join(root, 'app/components/ui/Motion.tsx'), 'utf8');
    expect(src).toContain('(prefers-reduced-motion: reduce)');
    expect(src).toContain('(any-hover: hover) and (any-pointer: fine)');
    expect(src).toContain('cancelAnimationFrame');
    expect(src).toContain('removeEventListener');
    expect(src).toContain('role="switch"');
    expect(src).toContain('aria-busy={isBusy}');
    expect(src).toContain("fallback = '—'");
  });

  it('LayoutWrapper integrates ToastProvider, PageTransition, OriginMenu, and gliding nav pill', () => {
    const src = fs.readFileSync(path.join(root, 'app/components/LayoutWrapper.tsx'), 'utf8');
    expect(src).toContain('ToastProvider');
    expect(src).toContain('PageTransition');
    expect(src).toContain('OriginMenu');
    expect(src).toContain('useGlideIndicator');
    expect(src).toContain('pk-pill-glide');
  });

  it('integrates tab-specific motion primitives across all 8 tabs', () => {
    const files: Array<[string, string[]]> = [
      ['app/page.tsx', ['ParallaxMedia', 'MagneticLink', 'InteractiveCard', 'RollingCounter', 'pk-stagger', 'pk-card-hover']],
      ['app/standings/page.tsx', ['GlideSegmented', 'OriginMenu', 'RollingCounter', 'useToast', 'pk-row-enter', 'pk-progress-bar']],
      ['app/components/live/LiveCarTelemetry.tsx', ['InteractiveCard', 'ProgressRing', 'RollingCounter', 'ChartDrawReveal', 'pk-progress-bar']],
      ['app/components/live/LiveRaceControlHeader.tsx', ['GlideSegmented', 'RollingCounter']],
      ['app/components/live/LiveTimingTower.tsx', ['pk-row-enter']],
      ['app/live/page.tsx', ['ChartDrawReveal']],
      ['app/components/replay/ReplayTimeline.tsx', ['GlideSegmented', 'RollingCounter', 'pk-progress-bar', 'pk-press-squash']],
      ['app/lab/page.tsx', ['GlideSegmented', 'ChartDrawReveal', 'InteractiveCard']],
      ['app/predictor/page.tsx', ['GlideSegmented', 'ProgressButton', 'ProgressRing', 'SquashToggle', 'InteractiveCard']],
      ['app/news/page.tsx', ['ParallaxMedia', 'OriginMenu', 'InteractiveCard', 'pk-stagger', 'useToast']],
      ['app/gallery/page.tsx', ['GlideSegmented', 'OriginMenu', 'MagneticLink', 'MagneticButton', 'ParallaxMedia', 'InteractiveCard', 'ChartDrawReveal', 'RollingCounter', 'pk-stagger', 'pk-modal-backdrop', 'pk-modal-panel', 'useToast']],
      ['app/account/page.tsx', ['GlideSegmented', 'ProgressButton', 'SquashToggle', 'RollingCounter', 'pk-page-enter', 'pk-stagger', 'pk-row-enter', 'useToast']],
    ];
    for (const [rel, markers] of files) {
      const src = fs.readFileSync(path.join(root, rel), 'utf8');
      for (const m of markers) {
        expect(src, `${rel} should include ${m}`).toContain(m);
      }
    }
  });
});
