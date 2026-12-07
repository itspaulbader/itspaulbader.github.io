import type { ReactNode } from 'react';
import { MediaImage } from '@/components/media-image';

/** Full-bleed photo band near the end of a case: what's next, with an optional panel on the right. */
export function CtaBand({ id, title, body, action, panel, image }: {
  id?: string; title: ReactNode; body?: ReactNode; action?: ReactNode; panel?: ReactNode; image: { src: string; alt: string };
}) {
  return <section id={id} className="cta-band" aria-labelledby={id ? `${id}-title` : undefined} tabIndex={id ? -1 : undefined}>
    <div className="cta-band__media"><MediaImage src={image.src} alt={image.alt} loading="lazy"/></div>
    <div className="container cta-band__inner">
      <div className="cta-band__intro">
        <h2 id={id ? `${id}-title` : undefined}>{title}</h2>
        {body && <p>{body}</p>}
        {action}
      </div>
      {panel && <div className="cta-band__panel">{panel}</div>}
    </div>
  </section>;
}
