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

/* ───────────── Media rows (Apple iPhone 17: "Cameras.") ─────────────
   Large media beside a short head and copy, alternating sides down the page. */
export function MediaRows({ items }: { items: { eyebrow?: string; title: string; text: ReactNode; media: ReactNode }[] }) {
  return <div className="ap-rows">{items.map(item => <article key={item.title} className="ap-row">
    <div className="ap-row__media">{item.media}</div>
    <div className="ap-row__copy">
      {item.eyebrow && <p className="ap-row__eyebrow">{item.eyebrow}</p>}
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </div>
  </article>)}</div>;
}

/* ───────────── Stat blocks (Apple iPhone 17: "A19 chip. All-day battery life.") ─────────────
   A small label, a very large number and a caption, in columns split by hairlines. */
export function StatBlocks({ items, note }: { items: { label: string; value: string; caption: string }[]; note?: string }) {
  return <div className="ap-stats">
    <dl>{items.map(item => <div key={item.caption}>
      <dt>{item.label}</dt>
      <dd><strong>{item.value}</strong><span>{item.caption}</span></dd>
    </div>)}</dl>
    {note && <p className="ap-stats__note">{note}</p>}
  </div>;
}

/* ───────────── Triptych (Apple iPhone 17: "All in the family.") ─────────────
   Three images side by side, the middle one taller, then one centred paragraph. */
export function Triptych({ images, text }: { images: [ReactNode, ReactNode, ReactNode]; text: ReactNode }) {
  return <div className="ap-trip">
    <div className="ap-trip__images">{images.map((image, i) => <div key={i} className="ap-trip__image">{image}</div>)}</div>
    <p className="ap-trip__text">{text}</p>
  </div>;
}

/* ───────────── Model compare (Apple iPhone 17: "Worth the upgrade? See for yourself.") ─────────────
   A row of names to pick from; the tiles below change with the pick. */
export type CompareOption = { name: string; mark?: ReactNode; tiles: { value: string; label: string }[]; media?: ReactNode };
export function ModelCompare({ prompt, options }: { prompt: string; options: CompareOption[] }) {
  const [index, setIndex] = useState(0);
  const option = options[index];
  return <div className="ap-compare">
    <p className="ap-compare__prompt">{prompt}</p>
    <div className="ap-compare__picker" role="tablist" aria-label={prompt}>
      {options.map((o, i) => <button key={o.name} type="button" role="tab" aria-selected={i === index} onClick={() => setIndex(i)}>{o.mark}{o.name}</button>)}
    </div>
    <div className="ap-compare__panel" role="tabpanel" key={option.name}>
      <ul className="ap-compare__tiles">{option.tiles.map(tile => <li key={tile.label}><strong>{tile.value}</strong><span>{tile.label}</span></li>)}</ul>
      {option.media && <div className="ap-compare__media">{option.media}</div>}
    </div>
  </div>;
}

/* ───────────── Split banner (Apple iPhone 17: "Upgrade to iPhone.") ─────────────
   One wide panel: a centred head, then two halves side by side with a hand-off between them. */
export function SplitBanner({ eyebrow, title, left, right, bridge }: { eyebrow: string; title: string; left: ReactNode; right: ReactNode; bridge?: ReactNode }) {
  return <div className="ap-split">
    <p className="ap-split__eyebrow">{eyebrow}</p>
    <h3>{title}</h3>
    <div className="ap-split__halves"><div>{left}</div>{bridge && <div className="ap-split__bridge">{bridge}</div>}<div>{right}</div></div>
  </div>;
}

/* ───────────── Product cards (Apple iPhone 17: "Accessories. Snap it on. Show it off.") ─────────────
   Three cards: a visual on a soft panel, then a short headline and a line of copy. */
export function ProductCards({ items }: { items: { title: string; text: string; visual: ReactNode }[] }) {
  return <ul className="ap-products">{items.map(item => <li key={item.title}>
    <div className="ap-products__visual" aria-hidden="true">{item.visual}</div>
    <h4>{item.title}</h4>
    <p>{item.text}</p>
  </li>)}</ul>;
}

/* ───────────── Case structure (Tessera: "Case structure") ─────────────
   The project's phases in a row, each with what it produced. The last phase is marked as the outcome. */
export function CaseTimeline({ items, label }: { items: { phase: string; title: string; text: string; time?: string }[]; label: string }) {
  return <ol className="ts-timeline" aria-label={label} style={{ '--steps': items.length } as CSSProperties}>
    {items.map((item, i) => <li key={item.phase}>
      <p className="ts-timeline__top"><span>{String(i + 1).padStart(2, '0')}</span>{item.time && <em>{item.time}</em>}</p>
      <h4>{item.phase}</h4>
      <p className="ts-timeline__title">{item.title}</p>
      <p className="ts-timeline__text">{item.text}</p>
    </li>)}
  </ol>;
}

/* ───────────── Photo with chips (Tessera: interface chips floating over photography) ───────────── */
export function PhotoChips({ photo, chips }: { photo: ReactNode; chips: { title: string; text?: string; icon?: ReactNode; x: string; y: string }[] }) {
  return <figure className="ts-photo">
    {photo}
    {chips.map(chip => <figcaption key={chip.title} className="ts-chip" style={{ left: chip.x, top: chip.y }}>
      {chip.icon && <span className="ts-chip__icon" aria-hidden="true">{chip.icon}</span>}
      <span><b>{chip.title}</b>{chip.text && <small>{chip.text}</small>}</span>
    </figcaption>)}
  </figure>;
}

/* ───────────── Picker panel (Apple: "Worth the upgrade?", as on the Bershka account chapter) ─────────────
   A large white panel with a dropdown; two cards below follow the choice. */
export type PickerOption = { value: string; label: string; lede: string; points: { title: string; text: string }[]; media: ReactNode };
export function PickerPanel({ title, pickerLabel, options }: { title: ReactNode; pickerLabel: string; options: PickerOption[] }) {
  const [value, setValue] = useState(options[0].value);
  const option = options.find(o => o.value === value) ?? options[0];
  const id = useId();
  return <div className="alt-upgrade">
    <div className="alt-upgrade__head">
      <h3>{title}</h3>
      <div className="alt-upgrade__picker">
        <label htmlFor={id}>{pickerLabel}</label>
        <span className="alt-select alt-select--light">
          <select id={id} value={value} onChange={event => setValue(event.target.value)}>
            {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <ChevronDown aria-hidden="true" strokeWidth={2}/>
        </span>
      </div>
    </div>
    <p className="alt-upgrade__lede">{option.lede}</p>
    <ul className="alt-upgrade__grid" aria-live="polite">
      <li className="alt-upgrade__card">
        <ul className="alt-upgrade__points">{option.points.map(p => <li key={p.title}><p className="alt-kind" data-kind="fix">{p.title}</p><h4>{p.text}</h4></li>)}</ul>
      </li>
      <li className="alt-upgrade__card alt-upgrade__card--media" key={option.value}>{option.media}</li>
    </ul>
  </div>;
}

/* ───────────── Persona (Tessera: "Who it's for") ─────────────
   A photo tile beside the person's goals and frustrations, closed by a quote from the research. */
export function Persona({ photo, name, role, tags, goals, frustrations, quote, note }: {
  photo: ReactNode; name: string; role: string; tags: string[];
  goals: { title: string; figure?: string }[]; frustrations: string[];
  quote?: { text: string; cite: string }; note: string;
}) {
  return <div className="ts-persona">
    <div className="ts-persona__photo">{photo}<span className="ts-chip ts-persona__chip"><span><b>Composite persona</b><small>Built from the research</small></span></span></div>
    <div className="ts-persona__body">
      <h3>{name}</h3>
      <p className="ts-persona__role">{role}</p>
      <ul className="ts-persona__tags">{tags.map(t => <li key={t}>{t}</li>)}</ul>
      <div className="ts-persona__cols">
        <div><h4>Goals</h4><ul>{goals.map(g => <li key={g.title}>{g.figure && <span>{g.figure}</span>}{g.title}</li>)}</ul></div>
        <div><h4>Frustrations</h4><ul className="ts-persona__pains">{frustrations.map(f => <li key={f}>{f}</li>)}</ul></div>
      </div>
      {quote && <blockquote className="ts-persona__quote">“{quote.text}”<cite>{quote.cite}</cite></blockquote>}
      <p className="ts-persona__note">{note}</p>
    </div>
  </div>;
}
