import { contact } from '@/content/site';

/** One footer for every page. */
export function SiteFooter() {
  return <footer className="site-footer container">
    <div className="site-footer__inner">
      <span>Paul Bader · Copenhagen</span>
      <a href={`mailto:${contact.email}`}>Email</a>
      <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      <a href="#top">Back to top</a>
    </div>
  </footer>;
}
