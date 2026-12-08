'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { MediaImage } from '@/components/media-image';

type CaseHeroProps = {
  company: string;
  logo: string;
  title: string;
  deck: string;
  image: { src: string; mobile?: string; alt: string; width?: number; height?: number };
  tone: 'light' | 'dark';
  /** Max width of the title, in ch. */
  titleWidth?: number;
  /** Set the title in the page's gradient, as a product page does with its one hero headline. */
  gradient?: boolean;
  style?: CSSProperties;
};

/** Full-height cover that eases into an inset card as you scroll. Shared by every case study. */
export function CaseHero({ company, logo, title, deck, image, tone, titleWidth = 11, gradient = false, style }: CaseHeroProps) {
  const stage = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = stage.current, cover = frame.current;
    if (!host || !cover) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    const update = () => {
      raf = 0;
      const mobile = innerWidth <= 700;
      const amount = motion.matches ? 1 : Math.max(0, Math.min(1, -host.getBoundingClientRect().top / Math.min(220, innerHeight * 0.32)));
      const eased = 1 - (1 - amount) ** 2;
      cover.style.setProperty('--hero-side', `${eased * (mobile ? 10 : 14)}px`);
      cover.style.setProperty('--hero-top', `${eased * (mobile ? 10 : 14)}px`);
      cover.style.setProperty('--hero-bottom', `${eased * (mobile ? 16 : 28)}px`);
      cover.style.setProperty('--hero-radius', `${eased * (mobile ? 20 : 24)}px`);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', schedule); removeEventListener('resize', schedule); };
  }, []);

  return <section ref={stage} className={`case-hero case-hero--${tone}`} aria-labelledby="case-title"
    style={{ '--hero-title-width': `${titleWidth}ch`, ...style } as CSSProperties}>
    <div ref={frame} className="case-hero__frame">
      <picture className="case-hero__media">
        {image.mobile && <source media="(max-width: 700px)" srcSet={image.mobile}/>}
        <MediaImage src={image.src} alt={image.alt} width={image.width} height={image.height} fetchPriority="high"/>
      </picture>
      <div className="case-hero__copy">
        <p className="case-hero__company"><MediaImage src={logo} alt="" width={34} height={34}/>{company}</p>
        <h1 id="case-title">{gradient ? <span className="text-gradient">{title}</span> : title}</h1>
        <p className="case-hero__deck">{deck}</p>
      </div>
    </div>
  </section>;
}
