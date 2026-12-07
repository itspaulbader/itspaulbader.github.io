'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CarouselApi } from '@/components/ui/carousel';

type PaginationProps = { api: CarouselApi; label: string; className?: string; autoplayMs?: number };

export function CarouselPagination({ api, label, className = '', autoplayMs }: PaginationProps) {
  const [position, setPosition] = useState({ index: 0, count: 0, previous: false, next: false });
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const progress = useRef(0);
  const fill = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      progress.current = 0;
      if (fill.current) fill.current.style.transform = 'scaleX(0)';
      setPosition({
        index: api.selectedScrollSnap(),
        count: api.scrollSnapList().length,
        previous: api.canScrollPrev(),
        next: api.canScrollNext(),
      });
    };
    update();
    api.on('select', update);
    api.on('reInit', update);
    return () => { api.off('select', update); api.off('reInit', update); };
  }, [api]);

  useEffect(() => {
    if (!autoplayMs || !api) return;
    const root = api.rootNode();
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .35 });
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const onVisibility = () => setHidden(document.hidden);
    const onPreference = () => setReducedMotion(preference.matches);
    observer.observe(root);
    onVisibility();
    onPreference();
    document.addEventListener('visibilitychange', onVisibility);
    preference.addEventListener('change', onPreference);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      preference.removeEventListener('change', onPreference);
    };
  }, [api, autoplayMs]);

  const running = Boolean(autoplayMs && playing && inView && !hidden && !reducedMotion && position.count > 1);
  useEffect(() => {
    if (!api || !autoplayMs || !running) return;
    let frame = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      progress.current = Math.min(1, progress.current + Math.min(now - previous, 100) / autoplayMs);
      previous = now;
      if (fill.current) fill.current.style.transform = `scaleX(${progress.current})`;
      if (progress.current >= 1) {
        progress.current = 0;
        api.scrollTo((api.selectedScrollSnap() + 1) % api.scrollSnapList().length);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [api, autoplayMs, running]);

  if (position.count < 2) return null;
  const move = (index: number) => api?.scrollTo(index, matchMedia('(prefers-reduced-motion: reduce)').matches);
  const lowerLabel = label.toLowerCase();

  return <div className={`media-pagination ${className}`}>
    <div className="media-pagination-control" role="group" aria-label={`${label} views`}>
      <div className="media-pagination-dots">
        {Array.from({ length: position.count }, (_, index) =>
          <Button key={index} variant="ghost" className="media-pagination-dot"
            aria-label={`Show ${lowerLabel} view ${index + 1} of ${position.count}`}
            aria-pressed={position.index === index} onClick={() => move(index)}>
            <span className="media-pagination-track">
              {position.index === index && autoplayMs && <span ref={fill} className="media-pagination-progress"/>}
            </span>
          </Button>)}
      </div>
      {autoplayMs && <Button variant="ghost" className="media-pagination-play" onClick={() => setPlaying(value => !value)}
        aria-label={playing ? `Pause automatic ${lowerLabel}` : `Play automatic ${lowerLabel}`}
        title={playing ? 'Pause autoplay' : 'Play autoplay'}>
        {playing ? <Pause aria-hidden="true"/> : <Play aria-hidden="true"/>}
      </Button>}
    </div>
    <div className="media-pagination-arrows">
      <Button variant="ghost" size="icon" aria-label={`Previous ${lowerLabel} view`} disabled={!position.previous} onClick={() => move(position.index - 1)}><ChevronLeft aria-hidden="true"/></Button>
      <Button variant="ghost" size="icon" aria-label={`Next ${lowerLabel} view`} disabled={!position.next} onClick={() => move(position.index + 1)}><ChevronRight aria-hidden="true"/></Button>
    </div>
    <span className="sr-only" aria-live={running ? 'off' : 'polite'}>{label} view {position.index + 1} of {position.count}</span>
  </div>;
}
