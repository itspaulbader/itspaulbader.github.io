import { ArrowRight } from 'lucide-react';
import { SiteNav } from '@/components/site/nav';
import { SiteFooter } from '@/components/site/footer';

export const metadata = { title: 'Page not found · Paul Bader' };

export default function NotFound() {
  return <>
    <SiteNav/>
    <main id="main" className="not-found container">
      <p className="eyebrow">404</p>
      <h1 className="h-display">This page isn’t here.</h1>
      <p className="lede">The link may be out of date. The work and the About page are still where they were.</p>
      <div className="about-hero__actions">
        <a className="btn btn--primary" href="/">Go to the homepage<ArrowRight aria-hidden="true"/></a>
        <a className="btn btn--secondary" href="/#work">See the work</a>
      </div>
    </main>
    <SiteFooter/>
  </>;
}
