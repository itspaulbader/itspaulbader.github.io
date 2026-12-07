'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';
import { BatteryFull, BriefcaseBusiness, CalendarDays, CheckCircle2, ChevronDown, ChevronLeft, Clock3, Globe2, Home, LogOut, MapPin, Search, Signal, UserRound, UsersRound, Wifi, X } from 'lucide-react';
import { MediaImage } from '@/components/media-image';
import { allEvents, mondaySections, people, searchPeople, todaySections, week, type Day, type GuideEvent, type StartView } from './data';

type Route = { view: Exclude<StartView, 'event' | 'profile'> } | { view: 'day'; day: Day } | { view: 'event'; id: string; origin: 'today' | 'week' } | { view: 'person'; id: string } | { view: 'logout' };
type Entry = { route: Route; top: number; trigger?: HTMLElement };

export function GrundfosPrototype({ initialView = 'today' }: { initialView?: StartView }) {
  const [route, setRoute] = useState<Route>(() => initialView === 'event' ? { view: 'event', id: 'infrastructure', origin: 'today' } : initialView === 'profile' ? { view: 'person', id: 'sarah' } : { view: initialView });
  const [expanded, setExpanded] = useState<Record<string, string[]>>({ today: ['Morning'], Monday: ['Morning', 'Afternoon'] });
  const [query, setQuery] = useState('');
  const history = useRef<Entry[]>([]);
  const pending = useRef<{ top: number; trigger?: HTMLElement } | null>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const map = useRef<HTMLDialogElement>(null);
  const uid = useId();
  useLayoutEffect(() => {
    if (!pending.current) return;
    const { top, trigger } = pending.current;
    scroll.current?.scrollTo(0, top);
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    else heading.current?.focus({ preventScroll: true });
    pending.current = null;
  }, [route]);
  function go(next: Route, root = false) {
    if (root) history.current = [];
    else history.current.push({ route, top: scroll.current?.scrollTop ?? 0, trigger: document.activeElement instanceof HTMLElement ? document.activeElement : undefined });
    pending.current = { top: 0 };
    setRoute(next);
  }
  function back() {
    const previous = history.current.pop();
    pending.current = previous ?? { top: 0 };
    setRoute(previous?.route ?? { view: 'today' });
  }
  const event = route.view === 'event' ? allEvents.find(item => item.id === route.id) : undefined;
  const person = route.view === 'person' ? people.find(item => item.id === route.id) : undefined;
  const root = route.view === 'day' ? 'week' : route.view === 'person' ? 'people' : route.view === 'event' ? route.origin : route.view;
  const signedOut = ['login', 'registered', 'logout'].includes(route.view);
  const results = searchPeople(query);
  function speaker(item: GuideEvent) {
    const match = people.find(person => person.name === item.speaker);
    return match ? <button className="gf-speaker gf-person-link" onClick={() => go({ view: 'person', id: match.id })}><UserRound aria-hidden="true"/>{item.speaker}</button> : <p className="gf-speaker"><UserRound aria-hidden="true"/>{item.speaker}</p>;
  }
  return <section className="gf-phone" aria-label="Grundfos interactive event guide">
    <div className="gf-status" aria-hidden="true"><span>10:01</span><span className="gf-notch"><i/><b/></span><span className="gf-status-icons"><Signal/><Wifi/><BatteryFull/></span></div>
    <div key={route.view} className="gf-scroll" ref={scroll}>
      {route.view === 'today' && <div className="gf-today"><h2 ref={heading} tabIndex={-1}>Today</h2><Schedule sections={todaySections} scheduleKey="today" prefix={uid} expanded={expanded} setExpanded={setExpanded} onOpen={go}/></div>}
      {route.view === 'week' && <div className="gf-today"><h2 ref={heading} tabIndex={-1}>Week Schedule</h2><div className="gf-week">{week.map(day => <button key={day} onClick={() => go({ view: 'day', day })} aria-label={`View ${day} schedule — ${day === 'Friday' ? 'Bjerringbro & Viborg' : 'Bjerringbro'}`}><MediaImage src={`/images/grundfos/${day.toLowerCase()}.png`} width={346} height={104} alt={`${day} · ${day === 'Friday' ? 'Bjerringbro & Viborg' : 'Bjerringbro'}`}/></button>)}</div></div>}
      {route.view === 'day' && <div className="gf-today"><Back onClick={back} label="Back to Week"/><h2 ref={heading} tabIndex={-1}>{route.day}</h2>{route.day === 'Monday' ? <Schedule sections={mondaySections} scheduleKey={route.day} prefix={uid} expanded={expanded} setExpanded={setExpanded} onOpen={go}/> : <Missing>The saved mockups include {route.day} in the week overview, but no agenda for this day.<button className="gf-text-button" onClick={() => go({ view: 'day', day: 'Monday' })}>Explore Monday’s documented schedule</button></Missing>}</div>}
      {event && <article className="gf-event"><Back onClick={back} label="Back to schedule"/><h2 ref={heading} tabIndex={-1}>{event.title}</h2><div className="gf-meta">{speaker(event)}<p><Clock3 aria-hidden="true"/>{event.detailTime ?? event.time}</p>{event.venue && <p><MapPin aria-hidden="true"/>{event.venue}</p>}</div>{event.agenda ? <><section className="gf-agenda"><h3>Agenda</h3><p>{event.agenda}</p></section><section className="gf-address"><h3>Address</h3><button onClick={() => map.current?.showModal()} aria-label="Enlarge venue map"><MediaImage src="/images/grundfos/event-map.png" width={346} height={175} alt="Satellite map showing Poul Due Jensen Academy"/></button><p>{event.address}</p></section></> : <Missing>This event appears in the original schedule. Its agenda and venue weren’t supplied, so only the documented information is shown.</Missing>}</article>}
      {route.view === 'people' && <div className="gf-today"><h2 ref={heading} tabIndex={-1}>Colleagues</h2><div className="gf-search"><Search aria-hidden="true"/><input type="search" aria-label="Search colleagues" placeholder="Search" value={query} onChange={e => setQuery(e.target.value)}/>{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X/></button>}</div><span className="sr-only" role="status">{results.length} colleagues found</span><div className="gf-people">{results.map(item => <button key={item.id} className="gf-person-card" onClick={() => go({ view: 'person', id: item.id })} aria-label={`View ${item.name}`}><MediaImage src={`/images/grundfos/${item.id}.png`} width={100} height={100} alt=""/><span><strong>{item.name}</strong>{item.bio || item.excerpt ? <span className="gf-bio-preview">{item.bio ?? item.excerpt}</span> : <span className="gf-person-prompt">View profile</span>}</span></button>)}</div>{!results.length && <div className="gf-empty"><p>No colleagues match “{query}”.</p><button className="gf-text-button" onClick={() => setQuery('')}>Clear search</button></div>}</div>}
      {person && <article className="gf-event gf-person"><Back onClick={back} label="Back to previous screen"/><MediaImage className="gf-portrait" src={`/images/grundfos/${person.id === 'sarah' ? 'sarah-profile' : person.id}.png`} width={346} height={346} alt={`Portrait used for ${person.name} in the original mockup`}/><h2 ref={heading} tabIndex={-1}>{person.name}</h2>{person.bio ? <><div className="gf-meta"><p><UserRound aria-hidden="true"/>{person.role}</p><p><BriefcaseBusiness aria-hidden="true"/>{person.department}</p><p><Globe2 aria-hidden="true"/>{person.country}</p></div><p className="gf-person-bio">{person.bio}</p></> : <><p className="gf-person-bio">{person.excerpt}</p><Missing>The original directory provides this introduction excerpt. A full biography, role and location weren’t supplied in the saved screens.</Missing></>}</article>}
      {signedOut && <div className="gf-account"><MediaImage className="gf-logo" src="/images/grundfos/wordmark.png" alt="Grundfos" width={195} height={90}/>{route.view === 'logout' ? <div className="gf-account-card"><LogOut aria-hidden="true"/><h2 ref={heading} tabIndex={-1}>You’re about to leave the app</h2><button className="gf-primary" onClick={() => { setQuery(''); setExpanded({ today: ['Morning'], Monday: ['Morning', 'Afternoon'] }); go({ view: 'login' }, true); }}>Log Out</button><button className="gf-text-button" onClick={back}>Go back</button></div> : route.view === 'registered' ? <div className="gf-account-card"><CheckCircle2 aria-hidden="true"/><h2 ref={heading} tabIndex={-1}>You’re registered</h2><p>We’ll notify you via email as soon as the app is available.</p><p className="gf-demo-label">Original waiting-screen copy. No registration or email is sent in this demo.</p><button className="gf-primary" onClick={() => go({ view: 'login' }, true)}>Close</button></div> : <><div className="gf-account-card"><h2 ref={heading} tabIndex={-1}>Log in with<br/>Microsoft 365</h2><label>Email<input type="text" value="your.email@example.com" readOnly tabIndex={-1}/></label><label>Password<input type="password" value="demo-only" readOnly tabIndex={-1}/></label><p className="gf-demo-label">Demo only · no account required</p></div><button className="gf-primary gf-login" onClick={() => go({ view: 'today' }, true)}>Enter demo</button></>}</div>}
    </div>
    {!signedOut && <nav className="gf-nav" aria-label="Event guide">{[{ view: 'today', label: 'Today', Icon: Home }, { view: 'week', label: 'Week', Icon: CalendarDays }, { view: 'people', label: 'Colleagues', Icon: UsersRound }, { view: 'logout', label: 'Logout', Icon: LogOut }].map(({ view, label, Icon }) => <button key={view} onClick={() => go({ view } as Route, view !== 'logout')} aria-current={root === view ? 'page' : undefined}><Icon aria-hidden="true"/><span>{label}</span></button>)}</nav>}
    <dialog className="gf-map-dialog" ref={map} aria-label="Venue map"><button autoFocus onClick={() => map.current?.close()} aria-label="Close map"><X/></button><MediaImage src="/images/grundfos/event-map.png" width={346} height={175} alt="Satellite map showing Poul Due Jensen Academy"/><p>Poul Due Jensens Vej 21, 8850 Bjerringbro</p></dialog>
  </section>;
}
function Back({ onClick, label }: { onClick: () => void; label: string }) { return <button className="gf-back" onClick={onClick} aria-label={label}><ChevronLeft aria-hidden="true"/></button>; }
function Missing({ children }: { children: React.ReactNode }) { return <aside className="gf-missing"><span>Reconstruction note</span><p>{children}</p></aside>; }

function Schedule({ sections, scheduleKey, prefix, expanded, setExpanded, onOpen }: {
  sections: typeof todaySections; scheduleKey: string; prefix: string;
  expanded: Record<string, string[]>; setExpanded: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
  onOpen: (route: Route) => void;
}) {
  return sections.map(section => {
    const open = (expanded[scheduleKey] ?? ['Morning']).includes(section.name);
    const id = `${prefix}-${scheduleKey}-${section.name}`;
    return <section className="gf-section" key={section.name}>
      <h3><button aria-expanded={open} aria-controls={id} onClick={() => setExpanded(current => ({ ...current, [scheduleKey]: open ? (current[scheduleKey] ?? ['Morning']).filter(name => name !== section.name) : [...(current[scheduleKey] ?? ['Morning']), section.name] }))}><ChevronDown className={open ? '' : 'gf-closed'} aria-hidden="true"/>{section.name}</button></h3>
      <div id={id} hidden={!open} className="gf-cards">{section.events.length ? section.events.map(item => <button className="gf-card gf-clickable" key={item.id} onClick={() => onOpen({ view: 'event', id: item.id, origin: scheduleKey === 'today' ? 'today' : 'week' })} aria-label={`View ${item.title}`}><span className="gf-kind">{item.kind}</span><strong>{item.title}</strong><span className="gf-speaker">{item.speaker}</span><span className="gf-time">{item.time}</span></button>) : <Missing>Evening programme details aren’t available in the saved reference.</Missing>}</div>
    </section>;
  });
}
