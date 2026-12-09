import { Rail } from './rail';
import { Section, SectionHead } from './section';
import { MediaImage } from '@/components/media-image';

export type Highlight = { title: string; image: string; alt: string; tone?: 'light' | 'dark'; focus?: string; focusMobile?: string; copyWidth?: string; copyWidthMobile?: string; placeMobile?: Highlight['place']; zoomMobile?: string; place?: 'top-left' | 'top-right' | 'top-center' | 'bottom-left' | 'bottom-right' | 'center-left' };

/** "Get the highlights." The same rail of image cards on every case study. */
export function Highlights({ items }: { items: Highlight[] }) {
  return <Section id="highlights" className="highlights" labelledBy="highlights-title">
    <div className="container"><SectionHead id="highlights-title" title="Get the highlights."/></div>
    <Rail label="Highlights" autoplayMs={5500} slideClassName="highlight-slide" items={items.map(item =>
      <article data-place={item.place ?? 'top-left'} data-place-mobile={item.placeMobile} className={`highlight-card${item.tone === 'dark' ? ' highlight-card--dark' : ''}`}
        style={{ ...(item.focus ? { '--focus': item.focus } : {}), ...(item.focusMobile ? { '--focus-mobile': item.focusMobile } : {}), ...(item.copyWidth ? { '--copy-width': item.copyWidth } : {}), ...(item.copyWidthMobile ? { '--copy-width-mobile': item.copyWidthMobile } : {}), ...(item.zoomMobile ? { '--zoom-mobile': item.zoomMobile } : {}) } as React.CSSProperties}>
        <MediaImage src={item.image} alt={item.alt} loading="lazy" width={1536} height={1024}/>
        <h3>{item.title}</h3>
      </article>)}/>
  </Section>;
}
