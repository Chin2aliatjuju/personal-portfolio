import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) {
      return;
    }

    let frameId: number | null = null;

    const computeActive = () => {
      frameId = null;
      const scrollY = window.scrollY;

      if (scrollY < 180) {
        setActiveId('');
        return;
      }

      // Trigger line roughly one-third down the viewport for natural bi-directional tracking
      const triggerY = scrollY + window.innerHeight * 0.34;
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= triggerY) {
          current = id;
        }
      }

      // Ensure bottom-most section highlights when scrolled to page end
      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveId(current);
    };

    const schedule = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [sectionIds]);

  return activeId;
}
