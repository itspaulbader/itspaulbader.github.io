import type { CSSProperties, ReactNode } from 'react';

type Tone = 'light' | 'band' | 'dark';

/**
 * One chapter of a product-page style case study.
 * Every chapter has the same head: a small eyebrow, one large headline and a short intro
 * whose first phrase is set in ink and the rest in grey. Then one main visual.
 * Chapters alternate light and band backgrounds; the closing chapter is dark.
 */
export function Chapter({ id, eyebrow, title, intro, action, tone = 'light', center = false, photo, className = '', children }: {
  id: string; eyebrow: string; title: ReactNode; intro?: ReactNode; action?: ReactNode;
  tone?: Tone; /** Centre the head over a centred visual, for a chapter that should break the rhythm. */ center?: boolean;
  /** A photo behind a dark chapter, darkened so white text stays readable. */ photo?: string;
  className?: string; children?: ReactNode;
}) {
  return <section id={id} aria-labelledby={`${id}-title`} tabIndex={-1}
    className={`chapter chapter--${tone}${center ? ' chapter--center' : ''}${photo ? ' chapter--photo' : ''}${className ? ` ${className}` : ''}`}
    style={photo ? { '--chapter-photo': `url('${photo}')` } as CSSProperties : undefined}>
    <div className="container chapter__head">
      <p className="chapter__eyebrow">{eyebrow}</p>
      <h2 id={`${id}-title`} className="chapter__title">{title}</h2>
      {(intro || action) && <div className="chapter__intro">
        {intro && <p>{intro}</p>}
        {action}
      </div>}
    </div>
    {children}
  </section>;
}

/** A smaller head for a second step inside the same chapter. */
export function ChapterStep({ id, title, intro, children }: { id: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return <div className="chapter__step" aria-labelledby={`${id}-title`} role="group">
    <div className="container chapter__step-head">
      <h3 id={`${id}-title`}>{title}</h3>
      {intro}
    </div>
    {children}
  </div>;
}
