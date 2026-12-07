import type { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  band?: boolean;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
};

/** Every page section. Vertical rhythm and backgrounds come only from here. */
export function Section({ id, band, className = '', labelledBy, children }: SectionProps) {
  return <section id={id} aria-labelledby={labelledBy} tabIndex={id ? -1 : undefined}
    className={`section${band ? ' section--band' : ''}${className ? ` ${className}` : ''}`}>
    {children}
  </section>;
}

type HeadProps = {
  id?: string;
  title: ReactNode;
  eyebrow?: ReactNode;
  lede?: ReactNode;
  aside?: ReactNode;
  className?: string;
};

/** Title left, optional lede and action right. The only way section headings are rendered. */
export function SectionHead({ id, title, eyebrow, lede, aside, className = '' }: HeadProps) {
  const hasAside = Boolean(lede || aside);
  return <header className={`section-head${hasAside ? '' : ' section-head--solo'}${className ? ` ${className}` : ''}`}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2 id={id}>{title}</h2>
    {hasAside && <div className="section-head__aside">
      {typeof lede === 'string' ? <p>{lede}</p> : lede}
      {aside}
    </div>}
  </header>;
}
