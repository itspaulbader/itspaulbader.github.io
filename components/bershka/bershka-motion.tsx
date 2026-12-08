'use client';

import { useEffect } from 'react';

/* Scroll-triggered motion for the Bershka case.
   Elements marked [data-reveal] get data-in once they scroll into view; CSS does the rest.
   [data-count] numbers count up from zero. Nothing is hidden until this runs, and with
   reduced motion it never runs, so content is always visible without it. */
export function BershkaMotion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    // Anything already on screen at load stays put: no flash of hidden content.
    const vh = innerHeight;
    targets.forEach(el => { if (el.getBoundingClientRect().top < vh * .9) el.dataset.in = 'true'; });
    root.dataset.motion = 'on';

    const countUp = (el: HTMLElement) => {
      const end = Number(el.dataset.count);
      const start = performance.now();
      const duration = 900;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - t, 4))));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        if (el.dataset.in) continue;
        el.dataset.in = 'true';
        el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
      }
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0.15 });
    targets.forEach(el => { if (!el.dataset.in) observer.observe(el); });

    return () => { observer.disconnect(); delete root.dataset.motion; };
  }, []);
  return null;
}
