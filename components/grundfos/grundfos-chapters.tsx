'use client';

/* Drawn visuals for the Grundfos chapters, placed inside the iPhone 17 section layouts
   from components/site/product-sections.tsx. Styles: styles/grundfos.css. */

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Plus, CalendarDays, ChevronDown, LogOut, CircleHelp, FileSpreadsheet, Home, LogIn, MapPin, UsersRound } from 'lucide-react';
import { SplitBanner } from '@/components/site/product-sections';
import { IosStatusBar } from '@/components/site/ios-status';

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
    {toast && <div className="gx-toast"><img className="gx-app-icon" src="/images/grundfos-icon.png" alt="" width={32} height={32}/><span><b>Room change</b>Market Outlook moves to {room}</span></div>}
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
  return <div ref={ref} className="gx-platform"><SplitBanner eyebrow="Power Apps and Excel" title="Change a cell. Every phone follows."
    left={<div className="gx-sheet" aria-hidden="true">
      <p className="gx-sheet__label"><FileSpreadsheet/>Programme.xlsx</p>
      <table><thead><tr><th/><th>Session</th><th>Time</th><th>Room</th></tr></thead>
        <tbody>{morning.map((row, i) => <tr key={row.time}>
          <th>{i + 2}</th><td>{row.title}</td><td>{row.time}</td><td data-edit={!!row.moved} key={row.moved ? room : undefined}>{row.moved ? room : row.room}</td>
        </tr>)}</tbody>
      </table>
    </div>}
    bridge={<><span>Power Apps</span><ArrowRight aria-hidden="true"/></>}
    right={<div className="gx-cut"><IPhone small day="Today" alert={step === 1} banner="Market Outlook and Growth is now in B4."
      rows={morning.map(row => ({ time: row.time, kind: row.moved ? 'Keynote' : 'Session', title: row.title,
        room: row.moved ? room : row.room, was: row.moved && room !== row.room ? row.room : undefined }))}/></div>}/></div>;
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

const fixes = [
  { title: 'Show progress.', saw: 'People asked how long registration would take.', change: 'A step counter and a progress bar on every registration screen.' },
  { title: 'Skip what’s optional.', saw: 'Optional steps stood between people and the programme.', change: 'Optional steps get a Skip button beside Continue.' },
  { title: 'Help where it’s needed.', saw: 'Questions came up at the same points in registration.', change: 'A help icon opens a short explanation next to the field.' },
];
/** An illustrative registration screen on a phone; the changed element carries a blue ring. */
function RegPhone({ fix }: { fix: number }) {
  const step = fix === 1 ? 3 : 2;
  return <div className="gx-iphone gx-reg" aria-hidden="true"><div className="gx-iphone__screen">
    <IosStatusBar/>
    <div className="gx-reg__body">
      <p className="gx-reg__app">Leaders Summit</p>
      <div className="gx-reg__progress" data-fix={fix === 0}><span>Step {step} of 3</span><i><b style={{ width: `${(step / 3) * 100}%` }}/></i></div>
      <h4>{fix === 1 ? 'Say hello' : 'About you'}</h4>
      {fix === 0 && <><label>Name<span>Sarah Johnson</span></label><label>Role<span>Head of IT Operations</span></label><label>Country<span>USA</span></label></>}
      {fix === 1 && <label><p>Short introduction <small>Optional</small></p><span className="gx-reg__area">A line for other attendees</span></label>}
      {fix === 2 && <><label className="gx-reg__help" data-fix="true">Department <CircleHelp/><em>Shown on your profile, so colleagues can find you.</em><span>IT Operations</span></label><label>Country<span>USA</span></label></>}
      <div className="gx-reg__actions" data-fix={fix === 1}>{fix === 1 && <span className="gx-reg__ghost">Skip</span>}<span>Continue</span></div>
    </div>
  </div></div>;
}
/** The three registration fixes, one row each: what testing showed beside the changed screen. */
export function TestingFixes() {
  return <ol className="gx-fixes">{fixes.map(({ title, saw, change }, i) => <li key={title} className="gx-fix">
    <div className="gx-fix__copy">
      <p className="gx-fix__n">Fix {i + 1}</p>
      <h3>{title}</h3>
      <dl>
        <div><dt>In testing</dt><dd>{saw}</dd></div>
        <div><dt>The change</dt><dd>{change}</dd></div>
      </dl>
    </div>
    <div className="gx-fix__stage"><RegPhone fix={i}/></div>
  </li>)}</ol>;
}

/* ───────────── Problem panel: the printed page beside the phone ───────────── */
/** Tuesday 8 May, as printed in the booklet photo; Partnerships for Impact is the session that moved. */
const tuesday = [
  { time: '11:30 – 12:15', kind: 'Workshop', title: 'Data, IoT and Performance', room: 'B2' },
  { time: '13:15 – 14:00', kind: 'Panel', title: 'Partnerships for Impact', room: 'B4', was: 'A1' },
  { time: '14:15 – 15:00', kind: 'Session', title: 'Regional Update: EMEA', room: 'C2' },
  { time: '15:15 – 16:00', kind: 'Session', title: 'Product Roadmap 2020+', room: 'A2' },
];
type PhoneRow = { time: string; kind: string; title: string; room: string; was?: string };
/** A proper iPhone with the guide's day list; the banner slides in when `alert` is on. */
function IPhone({ day, rows, banner, alert, small = false }: { day: string; rows: PhoneRow[]; banner: string; alert: boolean; small?: boolean }) {
  return <div className={`gx-iphone${small ? ' gx-iphone--sm' : ''}`} data-in={alert} aria-hidden="true">
    <div className="gx-iphone__screen">
      <IosStatusBar/>
      <div className="gx-iphone__banner"><img className="gx-app-icon" src="/images/grundfos-icon.png" alt="" width={32} height={32}/><span><b>Room change</b>{banner}</span><small>now</small></div>
      <p className="gx-iphone__day">{day}</p>
      <ol>{rows.map(row => <li key={row.title} data-moved={!!row.was}>
        <small>{row.kind}</small><b>{row.title}</b>
        <span><time>{row.time}</time><em>{row.was && <s>{row.was}</s>}{row.room}</em></span>
      </li>)}</ol>
    </div>
  </div>;
}
function GuidePhone() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return <div ref={ref}><IPhone day="Tuesday 8 May" rows={tuesday} banner="Partnerships for Impact is now in B4." alert={inView}/></div>;
}
export function PaperAndPhone() {
  return <div className="gx-duo">
    <figure><div className="gx-duo__stage gx-duo__stage--photo"><img src="/images/grundfos/brochure-programme.webp" alt="The printed week programme, with cancelled and moved sessions crossed out by hand" loading="lazy" width={1536} height={1024}/></div>
      <figcaption><b>On paper.</b> Once printed, a change meant crossing it out by hand.</figcaption></figure>
    <figure><div className="gx-duo__stage gx-duo__stage--phone"><GuidePhone/></div>
      <figcaption><b>In the guide.</b> The new room reaches every phone.</figcaption></figure>
  </div>;
}

/* ───────────── The guide: the parts as a list, the live reconstruction beside it ───────────── */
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
  const pillsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = pillsRef.current; const pill = row?.children[index] as HTMLElement | undefined;
    if (row && pill && row.scrollWidth > row.clientWidth) row.scrollTo({ left: pill.offsetLeft - 20, behavior: 'smooth' });
  }, [index]);
  const item = tour[index];
  return <div ref={ref} className="container"><div className="gx-look">
    <div ref={pillsRef} className="gx-look__pills" role="tablist" aria-label="Parts of the guide" aria-orientation="vertical">
      {tour.map((t, i) => { const on = i === index; return <button key={t.view} type="button" role="tab" aria-selected={on} className="gx-look__pill" onClick={() => setIndex(i)}>
        <span className="gx-look__plus" aria-hidden="true"><Plus strokeWidth={2.4}/></span>
        <span className="gx-look__label">{on ? <><b>{t.label}.</b> {t.copy}</> : t.label}</span>
      </button>; })}
    </div>
    <div className="gx-showcase__frame gx-look__phone">
      {load && <iframe key={item.view} src={`/work/grundfos/prototype/?embed=1&bg=light&view=${item.view}`} title={`Grundfos guide, ${item.label}`} loading="lazy"/>}
    </div>
  </div></div>;
}

/* ───────────── Design system: the guide's own colours, type and components ───────────── */
const palette = [
  { name: 'Ink', hex: '#01002C', use: 'Text and headings' },
  { name: 'Action blue', hex: '#008CFF', use: 'Speakers, rooms, active tab' },
  { name: 'Muted', hex: '#737386', use: 'Times and secondary text' },
  { name: 'Canvas', hex: '#F1F3F6', use: 'Screen background' },
  { name: 'Card', hex: '#FFFFFF', use: 'Sessions and profiles' },
];
const typeScale = [
  { size: 28, weight: 700, role: 'Screen title', sample: 'Sarah Johnson' },
  { size: 18, weight: 700, role: 'Section', sample: 'Morning' },
  { size: 14, weight: 700, role: 'Card title', sample: 'Driving Innovation in IT' },
  { size: 11, weight: 400, role: 'Speaker', sample: 'Sarah Johnson', blue: true },
  { size: 9, weight: 400, role: 'Time', sample: '09:00 AM – 10:00 AM' },
];
export function DesignSystem() {
  const [ink, blue, ...rest] = palette;
  return <div className="gx-ds">
    <section className="gx-ds__tile gx-ds__tile--ink" aria-labelledby="ds-type">
      <h3 id="ds-type" className="gx-ds__kicker">Typeface</h3>
      <p className="gx-ds__aa" aria-hidden="true">Aa</p>
      <div className="gx-ds__font"><b>Segoe UI</b><span>The Microsoft 365 typeface, native to Power Apps.</span></div>
      <p className="gx-ds__chip"><i style={{ background: ink.hex }}/>{ink.name} {ink.hex}</p>
    </section>
    <section className="gx-ds__colours" aria-labelledby="ds-colour">
      <h3 id="ds-colour" className="sr-only">Colour</h3>
      <div className="gx-ds__swatch gx-ds__swatch--hero" style={{ background: blue.hex }}>
        <span className="gx-ds__kicker">Colour</span>
        <div><b>{blue.name}</b><span>{blue.hex}</span><small>{blue.use}</small></div>
      </div>
      {rest.map(c => <div key={c.hex} className="gx-ds__swatch" data-tone={c.name === 'Muted' ? 'dark' : 'light'} style={{ background: c.hex }}>
        <b>{c.name}</b><span>{c.hex}</span><small>{c.use}</small>
      </div>)}
    </section>
    <section className="gx-ds__panel" aria-labelledby="ds-scale">
      <h3 id="ds-scale" className="gx-ds__kicker">Type scale</h3>
      <ol className="gx-ds__scale">{typeScale.map(t => <li key={t.role}>
        <b style={{ fontSize: t.size, fontWeight: t.weight, color: t.blue ? '#008CFF' : undefined }}>{t.sample}</b>
        <span>{t.role} · {t.size}</span>
      </li>)}</ol>
    </section>
    <section className="gx-ds__panel gx-ds__panel--stage" aria-labelledby="ds-components">
      <h3 id="ds-components" className="gx-ds__kicker">Components</h3>
      <ul className="gx-ds__components" aria-hidden="true">
        <li><div className="gx-ds__card"><small>Strategy Session</small><b>Driving Innovation in IT Infrastructure</b><span>Sarah Johnson</span><time>09:00 AM – 10:00 AM</time></div><p>Session card</p></li>
        <li><div className="gx-ds__notice"><img className="gx-app-icon" src="/images/grundfos-icon.png" alt="" width={32} height={32}/><span><b>Room change</b>Your next session is now in Room B.</span></div><p>Room-change notice</p></li>
        <li><div className="gx-ds__sections"><p className="gx-ds__section"><ChevronDown/>Morning</p><p className="gx-ds__section gx-ds__section--closed"><ChevronDown/>Afternoon</p></div><p>Day section</p></li>
        <li><div className="gx-ds__tabs"><span data-on="true"><Home/>Today</span><span><CalendarDays/>Week</span><span><UsersRound/>Colleagues</span><span><LogOut/>Logout</span></div><p>Tab bar</p></li>
      </ul>
    </section>
  </div>;
}
