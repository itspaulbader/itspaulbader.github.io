import { MediaImage } from '@/components/media-image';

export type Feature =
  | { kind: 'image'; title: string; image: string; alt: string; width: number; height: number; focus?: string }
  | { kind: 'stat'; before?: string; value: string; after: string };

/**
 * Product-page feature grid: white cards with a centred title and an image that bleeds off
 * the card's edge, plus wide stat cards with one large gradient figure.
 * Image cards take a third of a row, stat cards half a row.
 */
export function FeatureGrid({ items, label }: { items: Feature[]; label: string }) {
  return <ul className="feature-grid" aria-label={label}>
    {items.map(item => item.kind === 'image'
      ? <li key={item.title} className="feature-card feature-card--image" style={item.focus ? { '--feature-focus': item.focus } as React.CSSProperties : undefined}>
          <h3>{item.title}</h3>
          <div className="feature-card__media"><MediaImage src={item.image} alt={item.alt} width={item.width} height={item.height} loading="lazy"/></div>
        </li>
      : <li key={item.value} className="feature-card feature-card--stat">
          <p>
            {item.before && <span className="feature-card__before">{item.before}</span>}
            <strong>{item.value}</strong>
            <span className="feature-card__after">{item.after}</span>
          </p>
        </li>)}
  </ul>;
}
