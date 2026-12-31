import { useEffect } from 'react';

/**
 * Adds subtle pointer-reactive specular glass glare (--gx, --gy) to .glass-surface
 * elements using requestAnimationFrame and zero React re-renders.
 * Skipped automatically on coarse-pointer (touch) or reduced-motion devices.
 */
export function LiquidEffects() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (isReduced || !isFinePointer) return;

    let frameId: number | null = null;
    let activeEl: HTMLElement | null = null;
    let lastX = 0;
    let lastY = 0;

    const applyGlare = () => {
      frameId = null;
      if (!activeEl) return;
      const rect = activeEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = ((lastX - rect.left) / rect.width) * 100;
      const y = ((lastY - rect.top) / rect.height) * 100;
      activeEl.style.setProperty('--gx', `${x.toFixed(1)}%`);
      activeEl.style.setProperty('--gy', `${y.toFixed(1)}%`);
    };

    const onMove = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const surface = target?.closest('.glass-surface') as HTMLElement | null;
      if (!surface) return;
      activeEl = surface;
      lastX = event.clientX;
      lastY = event.clientY;
      if (frameId === null) {
        frameId = window.requestAnimationFrame(applyGlare);
      }
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      document.removeEventListener('pointermove', onMove);
    };
  }, []);

  return null;
}
