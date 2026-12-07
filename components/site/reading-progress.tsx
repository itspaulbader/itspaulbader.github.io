'use client';

import { useEffect, useRef } from 'react';

/** Thin bar at the top of case studies, from the first section to the end of the story. */
export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const start = document.querySelector('.case-hero');
      const end = document.getElementById('case-end');
      if (!start || !end || !bar.current) return;
      const from = start.getBoundingClientRect().bottom + scrollY - innerHeight * 0.5;
      const to = end.getBoundingClientRect().top + scrollY - innerHeight;
      bar.current.style.setProperty('--progress', String(Math.max(0, Math.min(1, (scrollY - from) / Math.max(1, to - from)))));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', schedule); removeEventListener('resize', schedule); };
  }, []);
  return <div ref={bar} className="reading-progress" aria-hidden="true"><span/></div>;
}
