'use client';

/* Section layouts every case study can use, each modelled on a section type of Apple's product pages.
   Styles live in styles/sections.css. The class names keep their original alt- prefix. */

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';

/* ───────────── Detail dialog (Apple: the card that opens from a plus) ─────────────
   One native <dialog> per section: Esc, focus trapping and the top layer come free. On phones it is a bottom sheet. */
function useDetailDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [content, setContent] = useState<ReactNode>(null);
  const titleId = useId();
  const open = (node: ReactNode, button: HTMLButtonElement) => {
    opener.current = button;
    setContent(node);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const element = <dialog ref={dialog} className="alt-modal" aria-labelledby={titleId}
    onClose={() => { setContent(null); opener.current?.focus(); }}
    onClick={event => { if (event.target === event.currentTarget) close(); }}>
    {content && <div className="alt-modal__card">
      <button type="button" className="alt-modal__close" aria-label="Close" onClick={close}><X aria-hidden="true" strokeWidth={2.6}/></button>
      {content}
    </div>}
  </dialog>;
  return { open, element, titleId };
}

export type DetailPart = { title: string; body: ReactNode };
function Parts({ parts }: { parts: DetailPart[] }) {
  return <>{parts.map(part => <div key={part.title} className="alt-modal__part"><h4>{part.title}</h4>
    {typeof part.body === 'string' ? <p>{part.body}</p> : part.body}
  </div>)}</>;
}

/** A plain list inside a dialog part: a bold label, then one sentence. */
export function DetailList({ items }: { items: [string, string][] }) {
  return <ul className="alt-modal__list">{items.map(([label, text]) => <li key={label + text}><b>{label}.</b> {text}</li>)}</ul>;
}

function PlusButton({ label, onClick }: { label: string; onClick: (button: HTMLButtonElement) => void }) {
  return <button type="button" className="alt-plus" aria-haspopup="dialog" aria-label={label} onClick={event => onClick(event.currentTarget)}>
    <Plus aria-hidden="true" strokeWidth={2.4}/>
  </button>;
}

/* ───────────── Icon cards (Apple: environment / values) ─────────────
   A small icon and one sentence per card. With parts, a plus opens the details. */
export type IconCard = { /** An icon element, e.g. <Users/>. */ icon: ReactNode; name: string; lede: string; parts?: DetailPart[] };
export function IconCards({ items, label, columns = 4 }: { items: IconCard[]; label: string; columns?: 2 | 3 | 4 }) {
  const { open, element, titleId } = useDetailDialog();
  return <>
    <ul className="alt-icards" aria-label={label} style={{ '--cols': columns } as CSSProperties}>
      {items.map(({ icon, name, lede, parts }) => <li key={name} className="alt-icard" data-plain={!parts || undefined}>
        <span className="alt-icard__icon" aria-hidden="true">{icon}</span>
        <h4><b>{name}.</b> {lede}</h4>
        {parts && <PlusButton label={`More about ${name.toLowerCase()}`} onClick={button => open(<>
          <span className="alt-modal__icon" aria-hidden="true">{icon}</span>
          <h3 id={titleId}>{name}</h3>
          <p className="alt-modal__lede">{lede}</p>
          <Parts parts={parts}/>
        </>, button)}/>}
      </li>)}
    </ul>
    {element}
  </>;
}

/* ───────────── Figure cards ─────────────
   A small figure, one plain sentence and a grey label, in white cards. With detail, a plus opens it;
   `more` adds a link under the cards that opens one more dialog. */
export type FigureCard = { figure: string; title: string; label: string; detail?: { eyebrow: string; parts: DetailPart[] } };
export function FigureCards({ items, footnote, more, big = false }: {
  items: FigureCard[]; footnote?: ReactNode; /** Set the figure large, for a statistic. */ big?: boolean;
  more?: { link: string; eyebrow: string; title: string; body: ReactNode };
}) {
  const { open, element, titleId } = useDetailDialog();
  return <div className="alt-top">
    <ol className="alt-top__list">
      {items.map(item => <li key={item.title} data-plain={!item.detail || undefined}>
        <p className={big ? 'alt-top__count alt-top__count--big' : 'alt-top__count'}>{item.figure}</p>
        <h4>{item.title}</h4>
        <p className="alt-top__heuristic">{item.label}</p>
        {item.detail && <PlusButton label={`More about ${item.label.toLowerCase()}`} onClick={button => open(<>
          <p className="alt-modal__eyebrow">{item.detail!.eyebrow}</p>
          <h3 id={titleId}>{item.title}</h3>
          <Parts parts={item.detail!.parts}/>
        </>, button)}/>}
      </li>)}
    </ol>
    {(footnote || more) && <p className="alt-top__rest">{footnote}{footnote && more && ' '}
      {more && <button type="button" className="alt-top__all" aria-haspopup="dialog" onClick={event => open(<>
        <p className="alt-modal__eyebrow">{more.eyebrow}</p>
        <h3 id={titleId}>{more.title}</h3>
        {more.body}
      </>, event.currentTarget)}>{more.link}</button>}
    </p>}
    {element}
  </div>;
}

/* ───────────── Compare columns (Apple: "Compare models") ─────────────
   One column per option: a mark, a name, a tag, then the same rows in the same order. */
export type CompareColumn = { mark: ReactNode; name: string; tag: string; rows: { label: string; text: string }[]; link?: { href: string; label: string } };
export function CompareColumns({ items, label }: { items: CompareColumn[]; label: string }) {
  return <ul className="alt-compare" aria-label={label} style={{ '--cols': items.length } as CSSProperties}>
    {items.map(item => <li key={item.name} className="alt-compare__col">
      <div className="alt-compare__mark">{item.mark}</div>
      <h4>{item.name}</h4>
      <p className="alt-compare__tag">{item.tag}</p>
      <dl>{item.rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.text}</dd></div>)}</dl>
      {item.link && <a className="alt-compare__link" href={item.link.href} target="_blank" rel="noreferrer">{item.link.label}<ChevronRight aria-hidden="true"/></a>}
    </li>)}
  </ul>;
}

/* ───────────── Card carousel (Apple: "Why Apple is the best place to shop") ─────────────
   White cards in a row that scrolls sideways, with arrow buttons at the end. */
export function CardCarousel({ items, label }: { items: { title: string; text: string; visual: ReactNode }[]; label: string }) {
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

/* ───────────── Question panel (Apple: "Questions? Answers.") ─────────────
   With answers, each question opens like an accordion. Without, the questions are a plain list. */
export function Questions({ items, title }: { items: { q: string; a?: ReactNode }[]; title?: string }) {
  return <div className="alt-faq">
    {title && <h3 className="alt-faq__title">{title}</h3>}
    {items.map((item, i) => item.a
      ? <details key={item.q} className="alt-faq__item" open={i === 0}>
        <summary><span>{item.q}</span><ChevronDown aria-hidden="true" strokeWidth={2}/></summary>
        <div className="alt-faq__answer">{item.a}</div>
      </details>
      : <p key={item.q} className="alt-faq__item alt-faq__item--plain">{item.q}</p>)}
  </div>;
}
