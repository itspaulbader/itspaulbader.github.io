'use client';

/* Section layouts for the alternative Bershka page, each modelled on one section type of Apple's
   iPhone product page. The data comes from the components the preview page already uses. */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { shoppers, heuristics } from './bershka-research';
import { points, Shot } from './bershka-account-options';

/* ───────────── Sticky sub-nav ─────────────
   A frosted pill that takes over from the site nav once the hero has scrolled away. */
export function AltSubnav({ title, href, cta }: { title: string; href: string; cta: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight * 0.7);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <div className="alt-subnav" data-shown={shown} inert={!shown}>
    <div className="alt-subnav__pill">
      <a href="#top" className="alt-subnav__title">{title}</a>
      <a href={href} target="_blank" rel="noreferrer" className="alt-subnav__cta">{cta}</a>
    </div>
  </div>;
}

/* ───────────── Icon cards (Apple: environment / values) ─────────────
   One white card per shopper group: a small icon, one sentence, and a plus that opens the details in place. */
export function AltShopperCards() {
  const [open, setOpen] = useState<number | null>(null);
  return <ul className="alt-icards" aria-label="Shopper groups">
    {shoppers.map(({ icon: Icon, name, who, need, broke, fix }, i) => {
      const isOpen = open === i;
      const id = `alt-shopper-${i}`;
      return <li key={name} className="alt-icard" data-open={isOpen}>
        <Icon className="alt-icard__icon" aria-hidden="true" strokeWidth={1.6}/>
        <h4><b>{name}.</b> {who}</h4>
        <dl id={id} className="alt-icard__more" hidden={!isOpen}>
          <div><dt>Needs</dt><dd>{need}</dd></div>
          <div data-kind="issue"><dt>Where it broke</dt><dd>{broke}</dd></div>
          <div data-kind="fix"><dt>In the redesign</dt><dd>{fix}</dd></div>
        </dl>
        <button type="button" className="alt-plus" aria-expanded={isOpen} aria-controls={id}
          aria-label={isOpen ? `Close ${name}` : `More about ${name.toLowerCase()}`} onClick={() => setOpen(isOpen ? null : i)}>
          <Plus aria-hidden="true" strokeWidth={2.4}/>
        </button>
      </li>;
    })}
  </ul>;
}

/* ───────────── Compare box (Apple: "Compare with") ─────────────
   A rounded panel: three large figures, then a dropdown that narrows the issues to one heuristic. */
export function AltHeuristicBox() {
  const [pick, setPick] = useState('all');
  const shown = pick === 'all' ? heuristics : heuristics.filter(h => h.name === pick);
  return <div className="alt-box">
    <dl className="alt-box__stats">
      <div><dt>Screens reviewed</dt><dd>16</dd></div>
      <div><dt>Issues found</dt><dd>48</dd></div>
      <div><dt>Rated critical</dt><dd>27</dd></div>
    </dl>
    <div className="alt-box__filter">
      <label htmlFor="alt-heuristic">Show</label>
      <span className="alt-select">
        <select id="alt-heuristic" value={pick} onChange={event => setPick(event.target.value)}>
          <option value="all">All ten heuristics</option>
          {heuristics.map(h => <option key={h.name} value={h.name}>{h.name}</option>)}
        </select>
        <ChevronDown aria-hidden="true" strokeWidth={2}/>
      </span>
    </div>
    <ul className="alt-box__list" aria-live="polite">
      {shown.map(h => <li key={h.name}>
        <strong>{h.count}</strong>
        <span><b>{h.name}.</b> For example: {h.example.toLowerCase()}.</span>
      </li>)}
    </ul>
  </div>;
}

/* ───────────── Upgrade grid (Apple: "Worth the upgrade?") ─────────────
   A large panel with a version picker; each card is a short label above a crop of that screen. */
export function AltAccountCompare() {
  const [side, setSide] = useState<'original' | 'redesign'>('redesign');
  const redesign = side === 'redesign';
  return <div className="container">
    <div className="alt-upgrade">
      <div className="alt-upgrade__head">
        <h3>Same choices.<br/>Clearer order.</h3>
        <div className="alt-upgrade__picker">
          <label htmlFor="alt-account-side">Show the screens from</label>
          <span className="alt-select alt-select--light">
            <select id="alt-account-side" value={side} onChange={event => setSide(event.target.value as typeof side)}>
              <option value="redesign">The redesign</option>
              <option value="original">The original kiosk</option>
            </select>
            <ChevronDown aria-hidden="true" strokeWidth={2}/>
          </span>
        </div>
      </div>
      <p className="alt-upgrade__lede">{redesign ? 'Two screens, four changes.' : 'Two screens, four places where shoppers stopped.'}</p>
      <ul className="alt-upgrade__grid" aria-live="polite">
        {(['choice', 'receipt'] as const).map(screen => <li key={screen} className="alt-upgrade__card">
          <p className="alt-kind" data-kind={redesign ? 'fix' : 'issue'}>{screen === 'choice' ? 'Account choice' : 'Receipt'}</p>
          <ul className="alt-upgrade__points">
            {points.filter(point => point.screen === screen).map(point => <li key={point.fix}>
              <h4>{redesign ? point.fix : point.issue}</h4>
              <p>{redesign ? point.fixCopy : point.issueCopy}</p>
            </li>)}
          </ul>
          <div className="alt-upgrade__shot"><Shot side={side} screen={screen}/></div>
        </li>)}
      </ul>
    </div>
  </div>;
}

/* ───────────── Card carousel (Apple: "Why Apple is the best place to shop") ─────────────
   White cards in a row that scrolls sideways, with arrow buttons at the end. */
export function AltCardCarousel({ items, label }: { items: { title: string; text: string; visual: ReactNode }[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  const move = (direction: number) => {
    const el = track.current;
    const card = el?.querySelector('li');
    if (el && card) el.scrollBy({ left: direction * (card.getBoundingClientRect().width + 20), behavior: 'smooth' });
  };
  return <div className="alt-carousel">
    <ul ref={track} className="alt-carousel__track" aria-label={label}>
      {items.map((item, i) => <li key={item.title} className="alt-carousel__card" style={{ '--i': i } as CSSProperties}>
        <p className="alt-carousel__label">{String(i + 1).padStart(2, '0')}</p>
        <h4>{item.title}</h4>
        <p className="alt-carousel__text">{item.text}</p>
        <div className="alt-carousel__visual" aria-hidden="true">{item.visual}</div>
      </li>)}
    </ul>
    <div className="container alt-carousel__nav">
      <button type="button" aria-label="Previous" disabled={edge.start} onClick={() => move(-1)}><ChevronLeft aria-hidden="true"/></button>
      <button type="button" aria-label="Next" disabled={edge.end} onClick={() => move(1)}><ChevronRight aria-hidden="true"/></button>
    </div>
  </div>;
}

/* ───────────── Accordion panel (Apple: "Questions? Answers.") ───────────── */
export function AltQuestions({ items }: { items: { q: string; a: ReactNode }[] }) {
  return <div className="alt-faq">
    {items.map((item, i) => <details key={item.q} className="alt-faq__item" open={i === 0}>
      <summary><span>{item.q}</span><ChevronDown aria-hidden="true" strokeWidth={2}/></summary>
      <div className="alt-faq__answer">{item.a}</div>
    </details>)}
  </div>;
}
