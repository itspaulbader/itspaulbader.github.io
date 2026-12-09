'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './theme';

export type Page = 'home' | 'work' | 'about';

/** Floating pill navigation. Hides while scrolling down, returns on scroll up or focus. */
/** action: an optional button at the end of the pill, e.g. a case study's prototype. */
export function SiteNav({ page, action }: { page?: Page; action?: { label: string; href: string } }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let previous = Math.max(0, window.scrollY);
    let direction = 0;
    let travel = 0;
    const update = () => {
      const current = Math.max(0, window.scrollY);
      const delta = current - previous;
      previous = current;
      if (current < 70) { setHidden(false); travel = 0; return; }
      if (Math.abs(delta) < 1) return;
      const next = Math.sign(delta);
      travel = direction === next ? travel + Math.abs(delta) : Math.abs(delta);
      direction = next;
      if (travel >= (next > 0 ? 36 : 14)) { setHidden(next > 0); travel = 0; }
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return <header className="site-nav-shell" data-hidden={hidden} onFocusCapture={() => setHidden(false)}>
    <nav aria-label="Main" className={action ? 'site-nav site-nav--action' : 'site-nav'}>
      <a href="/" className="site-nav-brand" aria-label="Paul Bader, home">PB</a>
      <div className="site-nav-links">
        <a href="/" aria-current={page === 'home' ? 'page' : undefined}>Home</a>
        <a href="/#work" aria-current={page === 'work' ? 'page' : undefined}>Work</a>
        <a href="/about" aria-current={page === 'about' ? 'page' : undefined}>About</a>
      </div>
      <div className="site-nav-end">
        <ThemeToggle/>
        {action && <a className="site-nav-action" href={action.href} target="_blank" rel="noreferrer">{action.label}<ArrowUpRight aria-hidden/></a>}
      </div>
    </nav>
  </header>;
}
