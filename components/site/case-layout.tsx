import type { ReactNode } from 'react';
import { SiteNav } from './nav';
import { SiteFooter } from './footer';
import { ReadingProgress } from './reading-progress';
import { MoreWork } from './more-work';
import type { CaseId } from '@/content/projects';

/** Frame shared by every case study: nav, progress, the story, more work, footer. */
export function CaseLayout({ id, className = '', navAction, children }: { id: CaseId; className?: string; navAction?: { label: string; href: string }; children: ReactNode }) {
  return <div className={`case case--${id} ${className}`}>
    <a href="#main" className="skip-link">Skip to content</a>
    <SiteNav page="work" action={navAction}/>
    <ReadingProgress/>
    <main id="main">
      {children}
      <div id="case-end"/>
      <MoreWork current={id}/>
    </main>
    <SiteFooter/>
  </div>;
}
