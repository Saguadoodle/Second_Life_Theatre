import { useEffect, useState } from 'react';
import type { ActGroup } from '../types/playbill';

export interface ActiveStageState {
  sectionId: string;
  mood: ActGroup['mood'];
  label: string;
}

const EXTRA_SECTIONS: Array<{ id: string; label: string }> = [
  { id: 'ticket-studio', label: 'THEATRE STUB' },
  { id: 'wishlist', label: 'ENCORE WISHLIST' },
];

/**
 * 60fps scroll-driven parallax and section spy for 《第二人生剧场》.
 * Tracks all 5 navigable sections: Act I, Intermission, Act II, Ticket Studio, Wishlist.
 */
export function useStageScroll(acts: ActGroup[]): ActiveStageState {
  const [state, setState] = useState<ActiveStageState>({
    sectionId: acts[0]?.id ?? 'act-1',
    mood: acts[0]?.mood ?? 'overture',
    label: acts[0]?.roman ?? 'ACT I',
  });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(1, docHeight - vh);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      const root = document.documentElement.style;
      root.setProperty('--scroll-y', `${scrollY.toFixed(1)}px`);
      root.setProperty('--scroll-progress', progress.toFixed(4));

      // Per-act parallax normalized progress (-1.2 .. 1.2)
      const actNodes = document.querySelectorAll<HTMLElement>('[data-parallax-stage]');
      actNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const normalized = Math.max(
          -1.2,
          Math.min(1.2, (vh * 0.5 - center) / (vh * 0.85)),
        );
        node.style.setProperty('--stage-progress', normalized.toFixed(3));
      });

      const orderedIds = [
        ...acts.map((a) => a.id),
        ...EXTRA_SECTIONS.map((s) => s.id),
      ];
      const triggerLine = vh * 0.42;
      let currentId: string = acts[0]?.id ?? 'act-1';

      for (const id of orderedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerLine) {
          currentId = id;
        }
      }

      if (scrollY + vh >= docHeight - 60 && document.getElementById('wishlist')) {
        currentId = 'wishlist';
      }

      const matchedAct = acts.find((a) => a.id === currentId);
      const matchedExtra = EXTRA_SECTIONS.find((s) => s.id === currentId);
      const nextMood: ActGroup['mood'] =
        matchedAct?.mood ?? acts[acts.length - 1]?.mood ?? 'finale';
      const nextLabel =
        matchedAct?.roman ?? matchedExtra?.label ?? acts[0]?.roman ?? 'ACT I';

      setState((prev) =>
        prev.sectionId === currentId &&
        prev.mood === nextMood &&
        prev.label === nextLabel
          ? prev
          : { sectionId: currentId, mood: nextMood, label: nextLabel },
      );
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [acts]);

  return state;
}
