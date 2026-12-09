'use client';

/* Drawn visuals for the Grundfos chapters, placed inside the iPhone 17 section layouts
   from components/site/product-sections.tsx. Styles: styles/grundfos.css. */

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BellRing, ChevronRight, CircleHelp, FileSpreadsheet, Plus, X } from 'lucide-react';
import { SplitBanner } from '@/components/site/product-sections';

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

/** An illustrative morning, in the booklet's style. */
const morning = [
  { time: '08:30', title: 'Opening & Group Strategy', room: 'A1' },
  { time: '09:30', title: 'Market Outlook and Growth', room: 'B2', moved: 'B4' },
  { time: '10:30', title: 'Digital Solutions in Water', room: 'C1' },
  { time: '11:30', title: 'Smart Buildings & HVAC', room: 'A2' },
];

function PhoneList({ room, toast = false }: { room: string; toast?: boolean }) {
  return <div className="gx-mini-phone" aria-hidden="true">
    {toast && <div className="gx-toast"><BellRing/><span><b>Room change</b>Market Outlook moves to {room}</span></div>}
    <p className="gx-mini-phone__title">Today</p>
    <ol>{morning.map(row => <li key={row.time} data-moved={!!row.moved}>
      <span>{row.time}</span><b>{row.title}</b><i key={row.moved ? room : undefined}>{row.moved ? room : row.room}</i>
    </li>)}</ol>
  </div>;
}

/* ───────────── Problem rows: the printed page and the phone ───────────── */
export function PaperPage() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return <div ref={ref} className="gx-paper" data-in={inView} aria-hidden="true">
    <p className="gx-paper__head">Week programme <span>Tuesday</span></p>
    <ol>{morning.map(row => <li key={row.time} data-moved={!!row.moved}><span>{row.time}</span><b>{row.title}</b><i>{row.room}</i></li>)}</ol>
  </div>;
}
export function LivePhone() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return <div ref={ref} className="gx-live" data-in={inView}><PhoneList room="B4" toast/></div>;
}

/* ───────────── Platform: Excel to phone, in the split banner ───────────── */
export function SheetToPhoneBanner() {
  const rooms = ['B2', 'B4'];
  const [step, setStep] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>();
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStep(1); return; }
    const timer = window.setInterval(() => setStep(value => (value + 1) % 2), 2600);
    return () => window.clearInterval(timer);
  }, [inView]);
  const room = rooms[step];
  return <div ref={ref}><SplitBanner eyebrow="Power Apps and Excel" title="Change a cell. Every phone follows."
    left={<div className="gx-sheet" aria-hidden="true">
      <p className="gx-sheet__label"><FileSpreadsheet/>Programme.xlsx</p>
      <table><thead><tr><th/><th>Session</th><th>Time</th><th>Room</th></tr></thead>
        <tbody>{morning.map((row, i) => <tr key={row.time}>
          <th>{i + 2}</th><td>{row.title}</td><td>{row.time}</td><td data-edit={!!row.moved} key={row.moved ? room : undefined}>{row.moved ? room : row.room}</td>
        </tr>)}</tbody>
      </table>
    </div>}
    bridge={<><span>Power Apps</span><ArrowRight aria-hidden="true"/></>}
    right={<PhoneList room={room}/>}/></div>;
}

/* ───────────── Testing: one fragment of the registration screen per change ───────────── */
export function ProgressFragment() {
  return <div className="gx-frag"><p className="gx-frag__label">Step 2 of 3</p><i className="gx-frag__bar"><b/></i><p className="gx-frag__title">About you</p></div>;
}
export function SkipFragment() {
  return <div className="gx-frag"><p className="gx-frag__label">Short introduction <small>Optional</small></p><span className="gx-frag__input">A line for other attendees</span>
    <div className="gx-frag__actions"><span className="gx-frag__btn gx-frag__btn--ghost">Skip</span><span className="gx-frag__btn">Continue</span></div></div>;
}
export function HelpFragment() {
  return <div className="gx-frag"><p className="gx-frag__label">Department <CircleHelp/></p>
    <span className="gx-frag__tip">Shown on your profile, so colleagues can find you.</span><span className="gx-frag__input">IT Operations</span></div>;
}

/* ───────────── The guide (Apple iPhone 17: "Design." viewer) ─────────────
   Pill buttons down the left; the selected one opens to a sentence and the phone jumps there. */
const tour = [
  { view: 'today', label: 'Today', copy: 'Opens on the day’s agenda. Select a session for its time, speaker and venue map.' },
  { view: 'week', label: 'Week', copy: 'Grouped by day and location; inside each day, morning, afternoon and evening.' },
  { view: 'people', label: 'Colleagues', copy: 'A searchable directory that pairs names with faces, role and introduction.' },
  { view: 'event', label: 'Session', copy: 'Agenda, room and the building’s address on a map.' },
  { view: 'login', label: 'Sign in', copy: 'With the company Microsoft 365 account.' },
] as const;
export function GuideViewer() {
  const [index, setIndex] = useState(0);
  const [load, setLoad] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>();
  useEffect(() => { if (inView) setLoad(true); }, [inView]);
  const item = tour[index];
  return <div ref={ref} className="gx-viewer">
    <ul className="gx-viewer__pills" aria-label="Parts of the guide">
      {tour.map((t, i) => <li key={t.view}>
        <button type="button" aria-expanded={i === index} onClick={() => setIndex(i)}>
          <span className="gx-viewer__icon" aria-hidden="true">{i === index ? <X/> : <Plus/>}</span>
          <span className="gx-viewer__text"><b>{t.label}</b>{i === index && <span>{t.copy}</span>}</span>
        </button>
      </li>)}
    </ul>
    <div className="gx-viewer__stage">
      <div className="gx-viewer__frame">
        {load && <iframe key={item.view} src={`/work/grundfos/prototype/?embed=1&view=${item.view}`} title={`Grundfos guide, ${item.label}`} loading="lazy"/>}
      </div>
      <a className="gx-viewer__open" href={`/work/grundfos/prototype/?view=${item.view}`}>Open full screen<ChevronRight aria-hidden="true"/></a>
    </div>
  </div>;
}
