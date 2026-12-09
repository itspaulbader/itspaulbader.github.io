'use client';

/* Drawn visuals for the Grundfos chapters, placed inside the iPhone 17 section layouts
   from components/site/product-sections.tsx. Styles: styles/grundfos.css. */

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BellRing, CalendarDays, ChevronRight, CircleHelp, FileSpreadsheet, Home, LogIn, MapPin, UsersRound } from 'lucide-react';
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

/* ───────────── Problem panel: the printed page beside the phone ───────────── */
/** Tuesday 8 May, as printed in the booklet photo; Partnerships for Impact is the session that moved. */
const tuesday = [
  { time: '11:30 – 12:15', kind: 'Workshop', title: 'Data, IoT and Performance', room: 'B2' },
  { time: '13:15 – 14:00', kind: 'Panel', title: 'Partnerships for Impact', room: 'B4', was: 'A1' },
  { time: '14:15 – 15:00', kind: 'Session', title: 'Regional Update: EMEA', room: 'C2' },
  { time: '15:15 – 16:00', kind: 'Session', title: 'Product Roadmap 2020+', room: 'A2' },
];
function GuidePhone() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return <div ref={ref} className="gx-iphone" data-in={inView} aria-hidden="true">
    <div className="gx-iphone__screen">
      <div className="gx-iphone__status"><span>9:41</span><i className="gx-iphone__island"/><span className="gx-iphone__icons"><b/><b/><b/></span></div>
      <div className="gx-iphone__banner"><BellRing/><span><b>Room change</b>Partnerships for Impact is now in B4.</span><small>now</small></div>
      <p className="gx-iphone__day">Tuesday 8 May</p>
      <ol>{tuesday.map(row => <li key={row.title} data-moved={!!row.was}>
        <small>{row.kind}</small><b>{row.title}</b>
        <span><time>{row.time}</time><em>{row.was && <s>{row.was}</s>}{row.room}</em></span>
      </li>)}</ol>
    </div>
  </div>;
}
export function PaperAndPhone() {
  return <div className="gx-duo">
    <figure><div className="gx-duo__stage gx-duo__stage--photo"><img src="/images/grundfos/brochure-programme.webp" alt="The printed week programme, with cancelled and moved sessions crossed out by hand" loading="lazy" width={1536} height={1024}/></div>
      <figcaption><b>On paper.</b> Once printed, a change meant crossing it out by hand.</figcaption></figure>
    <figure><div className="gx-duo__stage gx-duo__stage--phone"><GuidePhone/></div>
      <figcaption><b>In the guide.</b> The new room reaches every phone.</figcaption></figure>
  </div>;
}

/* ───────────── The guide, in the same showcase as the Bershka kiosk ─────────────
   The live reconstruction in the middle, a dark tab bar below and one sentence under it. */
const tour = [
  { view: 'today', label: 'Today', icon: Home, copy: 'Opens on the day’s agenda. Select a session for its time, speaker and venue map.' },
  { view: 'week', label: 'Week', icon: CalendarDays, copy: 'Grouped by day and location; inside each day, morning, afternoon and evening.' },
  { view: 'people', label: 'Colleagues', icon: UsersRound, copy: 'A searchable directory that pairs names with faces, role and introduction.' },
  { view: 'event', label: 'Session', icon: MapPin, copy: 'Agenda, room and the building’s address on a map.' },
  { view: 'login', label: 'Sign in', icon: LogIn, copy: 'With the company Microsoft 365 account.' },
] as const;
export function GuideShowcase() {
  const [index, setIndex] = useState(0);
  const [load, setLoad] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>();
  useEffect(() => { if (inView) setLoad(true); }, [inView]);
  const item = tour[index];
  return <div ref={ref} className="kiosk-showcase container gx-showcase">
    <div className="gx-showcase__frame">
      {load && <iframe key={item.view} src={`/work/grundfos/prototype/?embed=1&bg=light&view=${item.view}`} title={`Grundfos guide, ${item.label}`} loading="lazy"/>}
    </div>
    <div className="kiosk-showcase__tabs" role="tablist" aria-label="Parts of the guide">
      {tour.map((t, i) => { const Icon = t.icon; return <button key={t.view} type="button" role="tab" className="kiosk-showcase__tab" aria-selected={i === index} onClick={() => setIndex(i)}>
        <Icon aria-hidden="true" strokeWidth={1.7}/><span>{t.label}</span>
      </button>; })}
    </div>
    <div className="kiosk-showcase__caption" aria-live="polite">
      <p className="kiosk-story__meta"><span data-kind="solution">Live</span>{item.label}</p>
      <p>{item.copy} <a className="gx-showcase__open" href={`/work/grundfos/prototype/?view=${item.view}`}>Open full screen<ChevronRight aria-hidden="true"/></a></p>
    </div>
  </div>;
}
