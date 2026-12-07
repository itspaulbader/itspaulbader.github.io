'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { CarouselPagination } from '@/components/carousel-pagination';

/** Horizontal carousel that starts at the container edge and bleeds to the right. */
export function Rail({ label, items, slideClassName = '', autoplayMs, className = '' }: {
  label: string; items: ReactNode[]; slideClassName?: string; autoplayMs?: number; className?: string;
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [reduced, setReduced] = useState(false);
  const plugins = useMemo(() => [WheelGesturesPlugin({ forceWheelAxis: 'x' })], []);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return <Carousel setApi={setApi} plugins={plugins} opts={{ align: 'start', containScroll: 'trimSnaps', skipSnaps: true, duration: reduced ? 0 : 25 }}
    className={`rail ${className}`} aria-label={label} tabIndex={0}>
    <CarouselContent className="rail-track">
      {items.map((item, index) => <CarouselItem key={index} className={`rail-slide ${slideClassName}`} aria-label={`${index + 1} of ${items.length}`}>{item}</CarouselItem>)}
    </CarouselContent>
    <CarouselPagination api={api} label={label} autoplayMs={autoplayMs}/>
  </Carousel>;
}
