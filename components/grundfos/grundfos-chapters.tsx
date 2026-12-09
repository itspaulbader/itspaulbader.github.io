'use client';

/* Visuals made for the Grundfos chapters. Each is drawn in HTML and CSS (styles/grundfos.css),
   except the guide tour, which embeds the interactive reconstruction. */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowRight, BellRing, ChevronRight, CircleHelp, DoorOpen, FileSpreadsheet, Printer, Smartphone } from 'lucide-react';

/** Adds data-in once the element scrolls into view, so CSS can animate it once. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } }, { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, inView] as const;
}

/* ───────────── Paper versus live ─────────────
   The same morning, printed and in the guide. On paper a moved session stays wrong; in the guide it updates. */
const morning = [
  { time: '08:30', title: 'Opening & Group Strategy', room: 'A1' },
  { time: '09:30', title: 'Market Outlook and Growth', room: 'B2', moved: 'B4' },
  { time: '10:30', title: 'Digital Solutions in Water', room: 'C1' },
  { time: '11:30', title: 'Smart Buildings & HVAC', room: 'A2' },
];
export function PaperVersusLive() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return <div ref={ref} className="gx-pvl" data-in={inView}>
    <figure className="gx-pvl__side">
      <div className="gx-paper" aria-hidden="true">
        <p className="gx-paper__head">Week programme <span>Tuesday</span></p>
        <ol>{morning.map(row => <li key={row.time} data-moved={!!row.moved}>
          <span>{row.time}</span><b>{row.title}</b><i>{row.room}</i>
        </li>)}</ol>
      </div>
      <figcaption><Printer aria-hidden="true"/><span><b>On paper.</b> Fixed the moment it went to print. A moved session stayed in its old room.</span></figcaption>
    </figure>
    <figure className="gx-pvl__side">
      <div className="gx-mini-phone" aria-hidden="true">
        <div className="gx-toast"><BellRing/><span><b>Room change</b>Market Outlook moves to B4</span></div>
        <p className="gx-mini-phone__title">Today</p>
        <ol>{morning.map(row => <li key={row.time} data-moved={!!row.moved}>
          <span>{row.time}</span><b>{row.title}</b><i>{row.moved ?? row.room}</i>
        </li>)}</ol>
      </div>
      <figcaption><Smartphone aria-hidden="true"/><span><b>In the guide.</b> The programme updates when the team changes it.</span></figcaption>
    </figure>
  </div>;
}

/* ───────────── Survey rings ─────────────
   Each feature as a ring that fills to its share of the 125 answers. */
export function SurveyRings({ items, note }: { items: { value: number; label: string; detail: string }[]; note: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return <div ref={ref} className="gx-rings" data-in={inView}>
    <ul>{items.map((item, i) => <li key={item.label} style={{ '--value': item.value, '--i': i } as CSSProperties}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="gx-ring__track" cx="60" cy="60" r="52" pathLength={100}/>
        <circle className="gx-ring__fill" cx="60" cy="60" r="52" pathLength={100}/>
      </svg>
      <strong>{item.value}%</strong>
      <h4>{item.label}</h4>
      <p>{item.detail}</p>
    </li>)}</ul>
    <p className="gx-rings__note">{note}</p>
  </div>;
}

/* ───────────── Bento: paper plus a code ───────────── */
function QrMark() {
  // A fixed decorative pattern, not a scannable code.
  const cells = Array.from({ length: 21 * 21 }, (_, i) => {
    const x = i % 21, y = Math.floor(i / 21);
    const finder = (cx: number, cy: number) => x >= cx && x < cx + 7 && y >= cy && y < cy + 7;
    if (finder(0, 0) || finder(14, 0) || finder(0, 14)) {
      const lx = x < 7 ? x : x - 14, ly = y < 7 ? y : y - 14;
      const ring = lx === 0 || lx === 6 || ly === 0 || ly === 6;
      const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
      return ring || core;
    }
    if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) return false;
    return ((x * 7 + y * 13 + x * y) % 5) < 2;
  });
  return <svg className="gx-qr" viewBox="-1 -1 23 23" aria-hidden="true">
    {cells.map((on, i) => on ? <rect key={i} x={i % 21} y={Math.floor(i / 21)} width="1.02" height="1.02"/> : null)}
  </svg>;
}
export function BrochureBento({ brochure, poster }: { brochure: ReactNode; poster: ReactNode }) {
  return <div className="gx-bento">
    <figure className="gx-tile gx-tile--photo gx-tile--wide">{brochure}<figcaption><b>The brochure stayed.</b> Familiar, easy to carry, and nothing to install.</figcaption></figure>
    <div className="gx-tile gx-tile--qr"><QrMark/><p><b>One code on every copy.</b> It opens the current programme.</p></div>
    <figure className="gx-tile gx-tile--photo">{poster}<figcaption><b>On posters.</b></figcaption></figure>
    <div className="gx-tile gx-tile--text"><DoorOpen aria-hidden="true"/><p><b>Beside conference rooms.</b> So the right room is one scan away.</p></div>
  </div>;
}

/* ───────────── App picker (Apple: choose a model) ─────────────
   One app at a time: its screens, what it does well and the takeaway. */
export type BenchmarkApp = { name: string; logo: ReactNode; focus: string; features: string; takeaway: string; screens: string };
export function AppPicker({ apps }: { apps: BenchmarkApp[] }) {
  const [index, setIndex] = useState(0);
  const app = apps[index];
  return <div className="gx-picker">
    <div className="gx-picker__tabs" role="tablist" aria-label="Event apps">
      {apps.map((item, i) => <button key={item.name} type="button" role="tab" id={`gx-app-${i}`} aria-selected={i === index} aria-controls="gx-app-panel"
        onClick={() => setIndex(i)}>{item.logo}<span>{item.name}</span></button>)}
    </div>
    <div className="gx-picker__panel" role="tabpanel" id="gx-app-panel" aria-labelledby={`gx-app-${index}`}>
      <div className="gx-picker__copy" key={app.name}>
        <p className="gx-picker__focus">{app.focus}</p>
        <h4>{app.name}</h4>
        <dl>
          <div><dt>What it does well</dt><dd>{app.features}</dd></div>
          <div><dt>Takeaway for Grundfos</dt><dd>{app.takeaway}</dd></div>
        </dl>
      </div>
      <div className="gx-picker__screens"><img key={app.screens} src={app.screens} alt={`${app.name} screens from the benchmark`} loading="lazy" width={1162} height={878}/></div>
    </div>
  </div>;
}

/* ───────────── Excel to phone ─────────────
   The team edits a row; the same session changes in the guide. */
export function SheetToPhone() {
  const rooms = ['B2', 'B4'];
  const [step, setStep] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>();
  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { if (inView) setStep(1); return; }
    const timer = window.setInterval(() => setStep(value => (value + 1) % 2), 2600);
    return () => window.clearInterval(timer);
  }, [inView]);
  const room = rooms[step];
  return <div ref={ref} className="gx-sync" aria-label="A room change edited in Excel appears in the guide">
    <div className="gx-sheet" aria-hidden="true">
      <p className="gx-sync__label"><FileSpreadsheet/>Programme.xlsx</p>
      <table><thead><tr><th/><th>Session</th><th>Time</th><th>Room</th></tr></thead>
        <tbody>{morning.map((row, i) => <tr key={row.time} data-active={!!row.moved}>
          <th>{i + 2}</th><td>{row.title}</td><td>{row.time}</td><td data-edit={!!row.moved} key={row.moved ? room : undefined}>{row.moved ? room : row.room}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <div className="gx-sync__arrow" aria-hidden="true"><span>Power Apps</span><ArrowRight/></div>
    <div className="gx-mini-phone gx-mini-phone--sync" aria-hidden="true">
      <p className="gx-mini-phone__title">Today</p>
      <ol>{morning.map(row => <li key={row.time} data-moved={!!row.moved}>
        <span>{row.time}</span><b>{row.title}</b><i key={row.moved ? room : undefined}>{row.moved ? room : row.room}</i>
      </li>)}</ol>
    </div>
  </div>;
}

/* ───────────── Registration, annotated ─────────────
   The three changes proposed after testing, shown on one registration step. */
export function RegistrationFixes() {
  return <div className="gx-reg">
    <div className="gx-mini-phone gx-mini-phone--reg" aria-hidden="true">
      <p className="gx-reg__progress"><span>Step 2 of 3</span><i><b/></i><em className="gx-pin">1</em></p>
      <p className="gx-mini-phone__title">About you</p>
      <label className="gx-field"><span>Department</span><span className="gx-input">IT Operations</span></label>
      <label className="gx-field"><span>Country</span><span className="gx-input">Denmark</span></label>
      <label className="gx-field"><span>Short introduction <small>Optional</small><CircleHelp/><em className="gx-pin">3</em></span><span className="gx-input gx-input--empty">A line for other attendees</span></label>
      <div className="gx-reg__actions"><span className="gx-btn gx-btn--ghost">Skip<em className="gx-pin">2</em></span><span className="gx-btn">Continue</span></div>
    </div>
    <ol className="gx-reg__notes">
      <li><em className="gx-pin">1</em><div><h4>Show progress.</h4><p>People asked how long registration would take.</p></div></li>
      <li><em className="gx-pin">2</em><div><h4>Make optional steps skippable.</h4><p>Only what is needed stands between people and the programme.</p></div></li>
      <li><em className="gx-pin">3</em><div><h4>Add guidance.</h4><p>Help right where questions came up in testing.</p></div></li>
    </ol>
  </div>;
}

/* ───────────── Guide tour ─────────────
   The interactive reconstruction in a phone, with a segmented control that jumps to each part. */
const tour = [
  { view: 'today', label: 'Today', copy: 'Today opens on the day’s agenda. Select a session for its time, speaker and venue map.' },
  { view: 'week', label: 'Week', copy: 'The week is grouped by day and location; inside each day, morning, afternoon and evening.' },
  { view: 'people', label: 'Colleagues', copy: 'A searchable directory pairs names with faces. A profile adds role, department and an introduction.' },
  { view: 'event', label: 'Session', copy: 'Each session has its agenda, room and the building’s address on a map.' },
  { view: 'login', label: 'Sign in', copy: 'Attendees sign in with their company Microsoft 365 account.' },
] as const;
export function GuideTour() {
  const [index, setIndex] = useState(0);
  const [load, setLoad] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>();
  useEffect(() => { if (inView) setLoad(true); }, [inView]);
  const item = tour[index];
  return <div ref={ref} className="gx-tour">
    <div className="gx-tour__tabs" role="group" aria-label="Jump to a part of the guide">
      {tour.map((t, i) => <button key={t.view} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{t.label}</button>)}
    </div>
    <p className="gx-tour__copy" aria-live="polite">{item.copy}</p>
    <div className="gx-tour__frame">
      {load && <iframe key={item.view} src={`/work/grundfos/prototype/?embed=1&view=${item.view}`} title={`Grundfos guide, ${item.label}`} loading="lazy"/>}
    </div>
    <p className="gx-tour__hint"><Smartphone aria-hidden="true"/>It works: tap through the phone.<a href={`/work/grundfos/prototype/?view=${item.view}`}>Open full screen<ChevronRight aria-hidden="true"/></a></p>
  </div>;
}
