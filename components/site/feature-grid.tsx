import type { ReactNode } from 'react';

export type Feature =
  | { kind: 'visual'; title: string; text: string; visual: ReactNode }
  | { kind: 'stat'; before?: string; value: string; after: string };

/**
 * Product-page feature grid: white cards that each make one point with a small visual
 * (an icon or a fragment of the interface), plus stat cards with one large figure.
 * Every card takes a third of a row on desktop.
 */
export function FeatureGrid({ items, label }: { items: Feature[]; label: string }) {
  return <ul className="feature-grid" aria-label={label}>
    {items.map(item => item.kind === 'visual'
      ? <li key={item.title} className="feature-card feature-card--visual">
          <div className="feature-card__visual" aria-hidden="true">{item.visual}</div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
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
