import { useEffect, useRef } from 'react';

export function AmbientBackdrop() {
  const layerRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frameId: number | null = null;

    const update = () => {
      frameId = null;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      if (barRef.current) {
        barRef.current.style.setProperty('--scroll-progress', progress.toFixed(4));
      }

      if (!prefersReduced && layerRef.current) {
        const offset = -Math.min(110, scrollY * 0.045);
        layerRef.current.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
      }
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div ref={barRef} className="scroll-progress-bar" />
      </div>

      <div className="ambient-canvas" aria-hidden="true">
        <div ref={layerRef} className="ambient-layer">
          <div className="ambient-orb ambient-orb--mint" />
          <div className="ambient-orb ambient-orb--orange" />
          <div className="ambient-orb ambient-orb--blue" />
          <div className="ambient-orb ambient-orb--lavender" />
          <div className="ambient-orb ambient-orb--pink" />
          <div className="ambient-orb ambient-orb--butter" />
        </div>
      </div>
    </>
  );
}
