'use client';

/* Section layouts for the alternative Bershka page, each modelled on one section type of Apple's
   iPhone product page. The data comes from the components the preview page already uses. */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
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
   One white card per shopper group: a small icon, one sentence and a plus. The plus opens the details
   in a modal, like Apple's: a large white card over a dimmed, blurred page. */
export function AltShopperCards() {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const show = (index: number, button: HTMLButtonElement) => {
    opener.current = button;
    setOpen(index);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const current = open === null ? null : shoppers[open];
  const CurrentIcon = current?.icon;
  return <>
    <ul className="alt-icards" aria-label="Kiosk user groups">
      {shoppers.map(({ icon: Icon, name, who }, i) => <li key={name} className="alt-icard">
        <Icon className="alt-icard__icon" aria-hidden="true" strokeWidth={1.6}/>
        <h4><b>{name}.</b> {who}</h4>
        <button type="button" className="alt-plus" aria-haspopup="dialog" aria-label={`More about ${name.toLowerCase()}`}
          onClick={event => show(i, event.currentTarget)}>
          <Plus aria-hidden="true" strokeWidth={2.4}/>
        </button>
      </li>)}
    </ul>
    <dialog ref={dialog} className="alt-modal" aria-labelledby="alt-modal-title"
      onClose={() => { setOpen(null); opener.current?.focus(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      {current && CurrentIcon && <div className="alt-modal__card">
        <button type="button" className="alt-modal__close" aria-label="Close" onClick={close}><X aria-hidden="true" strokeWidth={2.6}/></button>
        <CurrentIcon className="alt-modal__icon" aria-hidden="true" strokeWidth={1.5}/>
        <h3 id="alt-modal-title">{current.name}</h3>
        <p className="alt-modal__lede">{current.who}</p>
        <div className="alt-modal__part"><h4>What they needed.</h4><p>{current.need}</p></div>
        <div className="alt-modal__part"><h4>Where it broke.</h4><p>{current.broke}</p></div>
        <div className="alt-modal__part"><h4>In the redesign.</h4><p>{current.fix}</p></div>
      </div>}
    </dialog>
  </>;
}

/* ───────────── Top problems ─────────────
   The heuristic review in three plain sentences: the three heuristics that held half of the 48 issues. */
const topProblems = [
  { count: 10, title: 'The kiosk didn’t say what was happening.', heuristic: 'Visibility of system status',
    examples: [
      ['Payment', 'No instruction for the card terminal, and no sign of when it was ready.'],
      ['Processing', 'No meaningful progress while the payment went through.'],
      ['Basket', 'Only a total, not what had been scanned.'],
      ['Thank you', 'The last screen didn’t explain the steps left: the alarm tags and the bag.'],
    ],
    fix: 'Every step says what is happening and what to do next. The terminal shows when it is ready, in Bershka’s blue.' },
  { count: 8, title: 'Shoppers couldn’t change course.', heuristic: 'User control and freedom',
    examples: [
      ['Account choice', 'An account decision came before the purchase.'],
      ['Guest receipt', 'Choosing no account still asked for an email or phone number.'],
      ['Tax free', 'The question came after payment, once the receipt was already printing.'],
      ['Help', 'Tax free checkout depended on finding a colleague.'],
    ],
    fix: 'Items come first. Account and receipt are one optional step, and tax free is asked before paying, with help on screen.' },
  { count: 6, title: 'Too much on screen at once.', heuristic: 'Minimalist design',
    examples: [
      ['Privacy', 'Privacy copy took over the screen and hid the task.'],
      ['Create account', 'The keyboard filled most of the form.'],
      ['Bags', 'Tapping a bag opened a large photo instead of choosing it.'],
    ],
    fix: 'Each screen holds one task. Bags are added with a stepper in place, with no detour through a photo.' },
] as const;

export function AltHeuristicBox() {
  const [open, setOpen] = useState<number | 'all' | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const show = (which: number | 'all', button: HTMLButtonElement) => {
    opener.current = button;
    setOpen(which);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const total = heuristics.reduce((sum, h) => sum + h.count, 0);
  const rest = total - topProblems.reduce((sum, p) => sum + p.count, 0);
  const current = typeof open === 'number' ? topProblems[open] : null;
  return <div className="alt-top">
    <ol className="alt-top__list">
      {topProblems.map((problem, i) => <li key={problem.heuristic}>
        <p className="alt-top__count">{problem.count} issues</p>
        <h4>{problem.title}</h4>
        <p className="alt-top__heuristic">{problem.heuristic}</p>
        <button type="button" className="alt-plus" aria-haspopup="dialog" aria-label={`More about ${problem.heuristic.toLowerCase()}`}
          onClick={event => show(i, event.currentTarget)}>
          <Plus aria-hidden="true" strokeWidth={2.4}/>
        </button>
      </li>)}
    </ol>
    <p className="alt-top__rest">The other {rest} were spread across seven more heuristics.{' '}
      <button type="button" className="alt-top__all" aria-haspopup="dialog" onClick={event => show('all', event.currentTarget)}>See all ten</button>
    </p>
    <dialog ref={dialog} className="alt-modal" aria-labelledby="alt-top-title"
      onClose={() => { setOpen(null); opener.current?.focus(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      {open !== null && <div className="alt-modal__card">
        <button type="button" className="alt-modal__close" aria-label="Close" onClick={close}><X aria-hidden="true" strokeWidth={2.6}/></button>
        {current ? <>
          <p className="alt-modal__eyebrow">{current.heuristic} · {current.count} issues</p>
          <h3 id="alt-top-title">{current.title}</h3>
          <div className="alt-modal__part"><h4>Where it happened.</h4>
            <ul className="alt-modal__list">{current.examples.map(([screen, text]) => <li key={screen + text}><b>{screen}.</b> {text}</li>)}</ul>
          </div>
          <div className="alt-modal__part"><h4>In the redesign.</h4><p>{current.fix}</p></div>
        </> : <>
          <p className="alt-modal__eyebrow">{total} issues · 16 screens</p>
          <h3 id="alt-top-title">All ten heuristics.</h3>
          <ol className="alt-modal__counts">{heuristics.map(h => <li key={h.name}>
            <span><b>{h.name}</b><small>{h.example}.</small></span><strong>{h.count}</strong>
          </li>)}</ol>
        </>}
      </div>}
    </dialog>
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
