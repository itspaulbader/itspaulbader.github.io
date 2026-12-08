'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { Check, CircleHelp, Plus, ListOrdered, PackageCheck, Printer, ReceiptText, ScanLine, ShoppingBag, Megaphone, Tags, Timer, UserRound, UserRoundX, type LucideIcon } from 'lucide-react';
import { BeforeAfterToggle } from '@/components/before-after-toggle';
import { BershkaScreen, bershkaFrames as frames, type KioskFrame } from './bershka-excerpts';
import { ComparisonSide, chapters } from './bershka-journey';

type View = 'before' | 'after';

/** Keeps the page from jumping when a switch swaps two panels of different heights. */
function useStableSwitch(initial: View) {
  const [view, setView] = useState<View>(initial);
  const scroll = useRef<{ x: number; y: number } | null>(null);
  const change = (next: View) => { scroll.current = { x: window.scrollX, y: window.scrollY }; setView(next); };
  useLayoutEffect(() => {
    if (!scroll.current) return;
    window.scrollTo({ left: scroll.current.x, top: scroll.current.y, behavior: 'instant' });
    scroll.current = null;
  }, [view]);
  return [view, change] as const;
}

/** Shared wrapper: the kiosk stands need to know their screen's height to size the POS support. */
export function BershkaChapters({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    const visual = el?.querySelector<HTMLElement>('.bj-immersive-visual');
    if (!el || !visual) return;
    const update = () => {
      const screen = visual.querySelector('.bk-screen-stage')?.getBoundingClientRect();
      const bounds = visual.getBoundingClientRect();
      if (screen) el.style.setProperty('--pos-support-height', `${2 * (bounds.top + bounds.height / 2 - screen.top - screen.height / 2)}px`);
    };
    const observer = new ResizeObserver(update); observer.observe(visual); update();
    return () => observer.disconnect();
  }, []);
  return <div ref={root} className="bj-journey">{children}</div>;
}

/** One kiosk, one Before / After switch underneath. Replaces the two side-by-side columns. */
export function KioskCompare({ chapter }: { chapter: keyof typeof chapters }) {
  const [view, setView] = useStableSwitch('before');
  return <div className="kiosk-compare">
    <div className="kiosk-compare__switch">
      <BeforeAfterToggle value={view} onChange={setView} label={storyFrames[chapter].label}/>
    </div>
    <div className="bj-finish-comparison" data-mobile-view={view}>
      <ComparisonSide chapter={chapter} view="before"/>
      <ComparisonSide chapter={chapter} view="after"/>
    </div>
  </div>;
}

const accountCopy: Record<View, string> = {
  before: 'Guest checkout still asked for contact details before customers could continue.',
  after: 'After reviewing their items and adding or skipping a bag, shoppers can sign in, join or continue as a guest, then choose a receipt.',
};

export function AccountCompare() {
  const [view, setView] = useStableSwitch('before');
  return <div className="kiosk-compare kiosk-compare--account">
    <div className="kiosk-compare__switch">
      <BeforeAfterToggle value={view} onChange={setView} label="Compare account choices"/>
    </div>
    <p className="kiosk-compare__caption" aria-live="polite">{accountCopy[view]}</p>
    <div className="bj-account-device">
      {[frames.originalAccount, frames.account].map(frame => (
        <div key={frame.view} className="bj-account-panel" data-active={view === frame.view} inert={view !== frame.view}>
          <BershkaScreen station className="bk-account-station" frame={{ ...frame, annotations: true, autoplay: false }}
            controls={false} showSequence={false} showVersionLabel={false}/>
        </div>
      ))}
    </div>
  </div>;
}

/** screen: which state of the kiosk demo to hold (defaults to the step's position). tag: a short note such as "Moved". */
type StoryStep = { label: string; title: string; copy: string; icon: LucideIcon; screen?: number; tag?: string };
// Before lists the original's screens in order. After answers each issue in the same row, so both sides
// have the same count; the redesign has fewer screens, so some answers hold the same kiosk screen.
type StoryKey = keyof typeof chapters | 'account';
/** Which kiosk demo each story plays, per side. */
const storyFrames: Record<StoryKey, { label: string } & Record<View, KioskFrame>> = {
  begin: { label: chapters.begin.toggleLabel, before: chapters.begin.before.frame, after: chapters.begin.after.frame },
  finish: { label: chapters.finish.toggleLabel, before: chapters.finish.before.frame, after: chapters.finish.after.frame },
  account: { label: 'Compare account and receipt choices', before: frames.originalAccount, after: frames.account },
};
const stories: Record<StoryKey, Record<View, StoryStep[]>> = {
  begin: {
    before: [
      { label: 'Standby', icon: CircleHelp, title: 'Unclear starting action', copy: 'A red standby screen with no clear way to begin. Shoppers weren’t sure what to do first.' },
      { label: 'Account choice', icon: ListOrdered, title: 'Account before purchase', copy: 'Placing an item opens a membership decision before shoppers have seen what was scanned.' },
      { label: 'Receipt details', icon: UserRoundX, title: 'Receipt before the items', copy: 'Shoppers pick how to get a receipt before they have seen what they are buying.' },
      { label: 'Review items', icon: ShoppingBag, title: 'Items come last', copy: 'Only after all of that do shoppers see the clothes they are paying for.' },
    ],
    after: [
      { label: 'Place items', icon: ScanLine, screen: 0, title: 'Clear first action', copy: 'The screen tells shoppers to place their clothes in the tray, with the tray shown on screen.' },
      { label: 'Account choice', icon: ListOrdered, screen: 1, tag: 'Moved later', title: 'Account choice comes later', copy: 'Signing in, joining or continuing as a guest happens after items and bags, with the purchase still in view.' },
      { label: 'Receipt details', icon: ReceiptText, screen: 1, tag: 'Moved later', title: 'Receipt choice comes later', copy: 'Receipt options come with the account choice, once the items and bags are settled.' },
      { label: 'Review items', icon: PackageCheck, screen: 1, title: 'Items come first', copy: 'Every detected item and the total appear straight away, before any account choice.' },
    ],
  },
  finish: {
    before: [
      { label: 'Processing', icon: Timer, title: 'Unclear payment status', copy: 'The processing screen gives shoppers little feedback on what is happening.' },
      { label: 'Printing', icon: Printer, title: 'Receipt prints too early', copy: 'Printing begins while the tax-free choice is still ahead.' },
      { label: 'Tax free', icon: ReceiptText, title: 'Tax-free help comes late', copy: 'Shoppers are asked about a VAT refund after they have already paid.' },
      { label: 'Thank you', icon: CircleHelp, title: 'Unclear when to collect', copy: 'The thank-you screen leaves shoppers guessing when they can take their items.' },
    ],
    after: [
      { label: 'Processing', icon: Tags, screen: 0, title: 'Clear status', copy: 'After paying, the screen shows each item’s alarm being removed, so shoppers know what is happening.' },
      { label: 'Printing', icon: Printer, screen: 1, title: 'Receipt after every choice', copy: 'With tax-free help moved before payment, nothing is left to decide once the receipt prints.' },
      { label: 'Tax free', icon: ReceiptText, screen: 0, tag: 'Moved earlier', title: 'Tax-free help before paying', copy: 'Shoppers can ask for tax-free documents from the review or payment screen, not after paying.' },
      { label: 'Thank you', icon: Check, screen: 0, title: 'Clear to collect', copy: 'Each item turns ready, then the screen says “Take your items”, so shoppers know when to leave.' },
    ],
  },
  account: {
    before: [
      { label: 'Account choice', icon: ListOrdered, screen: 0, title: 'Equal visual weight', copy: 'Identify, create an account and continue without one look equally demanding, despite asking very different things.' },
      { label: 'Account choice', icon: Megaphone, screen: 0, title: 'Repeated promotion', copy: 'A MMBRS banner repeats benefits already shown in the create-account option.' },
      { label: 'No account', icon: UserRoundX, screen: 1, title: '“No account” still asks who you are', copy: 'Choosing to continue without an account immediately asks for a phone number or email.' },
      { label: 'No account', icon: Printer, screen: 1, title: 'Print is buried', copy: 'The printed receipt, the one option that needs no personal data, looks like footer text beside Continue.' },
    ],
    after: [
      { label: 'Account choice', icon: ListOrdered, screen: 0, title: 'Different choices look different', copy: 'Member, join and guest each get their own label and look, with the purchase still shown above them.' },
      { label: 'Account choice', icon: Megaphone, screen: 0, title: 'One offer, in its place', copy: 'The welcome offer sits inside the join option instead of a second banner.' },
      { label: 'Guest', icon: UserRound, screen: 1, title: 'Guest is named plainly', copy: '“Continue as guest” says outright that no account is created.' },
      { label: 'Guest', icon: Printer, screen: 1, title: 'Print is a real option', copy: 'Phone, email and print are three equal choices with none preselected. Print needs no phone number or email.' },
    ],
  },
};

/**
 * Scroll-driven comparison. The kiosk and an accordion of every step are pinned together;
 * scrolling through the section advances the accordion, fills the active step's line,
 * and holds the kiosk on that step's screen. Clicking a step scrolls to it.
 */
export function KioskStory({ chapter }: { chapter: StoryKey }) {
  const [view, setView] = useStableSwitch('before');
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const steps = stories[chapter][view];
  const longest = Math.max(stories[chapter].before.length, stories[chapter].after.length);
  const current = Math.min(active, steps.length - 1);

  // Scroll position → which step, and how far through it (drives the progress line without re-rendering).
  const measure = () => {
    const el = root.current;
    const pin = el?.querySelector<HTMLElement>('.kiosk-story__pin');
    if (!el || !pin) return null;
    const rect = el.getBoundingClientRect();
    const travel = Math.max(1, rect.height - pin.offsetHeight);
    return { rect, travel, progress: Math.min(1, Math.max(0, -rect.top / travel)) };
  };
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const m = measure();
      if (!m) return;
      const position = Math.min(steps.length - 0.0001, m.progress * steps.length);
      const index = Math.floor(position);
      setActive(index);
      root.current?.style.setProperty('--step-fill', String(position - index));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [steps.length]);
  const jumpTo = (index: number) => {
    const m = measure();
    if (!m) return;
    const top = window.scrollY + m.rect.top + ((index + 0.15) / steps.length) * m.travel;
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return <div ref={root} className="kiosk-story" data-view={view} style={{ '--story-steps': longest } as CSSProperties}>
    <div className="kiosk-story__pin">
      <div className="kiosk-story__stage">
        <div className="kiosk-story__screens">
          {(['before', 'after'] as const).map(side => (
            <div key={side} className="kiosk-story__screen bj-immersive-visual bj-material" data-active={side === view} inert={side !== view}>
              <BershkaScreen station frame={{ ...storyFrames[chapter][side], annotations: false }} controls={false}
                showSequence={false} showVersionLabel={false} step={side === view ? (steps[current].screen ?? current) : 0}/>
            </div>
          ))}
        </div>
      </div>
      {/* The switch sits with the list it changes. On phones the aside dissolves so the switch can lead the pinned stack. */}
      <div className="kiosk-story__aside">
        <div className="kiosk-story__switch"><BeforeAfterToggle value={view} onChange={setView} label={storyFrames[chapter].label}/></div>
      <ol className="kiosk-story__steps" aria-label={view === 'before' ? 'Original checkout, step by step' : 'Redesigned checkout, step by step'}>
        {steps.map((step, index) => {
          const Icon = step.icon;
          const open = index === current;
          const id = `${chapter}-${view}-step-${index}`;
          return <li key={`${view}-${index}`} className="kiosk-story__step" data-active={open} data-done={index < current}>
            <button type="button" className="kiosk-story__trigger" aria-expanded={open} aria-controls={id} onClick={() => jumpTo(index)}>
              <span className="kiosk-story__plus" aria-hidden="true"><Plus strokeWidth={2.6}/></span>
              <Icon className="kiosk-story__icon" aria-hidden="true" strokeWidth={1.7}/>
              <span>{step.title}</span>
            </button>
            <div id={id} className="kiosk-story__panel" aria-hidden={!open}>
              <div>
                <p className="kiosk-story__meta"><span data-kind={view === 'before' ? 'issue' : 'solution'}>{view === 'before' ? 'Issue' : 'Solution'}</span>{step.label}{step.tag && <em>{step.tag}</em>}</p>
                <p className="kiosk-story__copy">{step.copy}</p>
              </div>
            </div>
            <span className="kiosk-story__line" aria-hidden="true"><i/></span>
          </li>;
        })}
      </ol>
      </div>
    </div>
  </div>;
}

/**
 * Product-page showcase: one kiosk centred on its own, a Before / After switch above it and a row of
 * icon tabs below. Each tab holds the kiosk on its screen and names the issue or the fix underneath.
 * Used for the account chapter so it reads differently from the pinned kiosk stories.
 */
export function KioskShowcase({ chapter }: { chapter: StoryKey }) {
  const [view, setView] = useStableSwitch('before');
  const [active, setActive] = useState(0);
  const steps = stories[chapter][view];
  const current = Math.min(active, steps.length - 1);
  const step = steps[current];
  const tabsId = `${chapter}-showcase`;
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + steps.length) % steps.length;
    setActive(next);
    document.getElementById(`${tabsId}-tab-${next}`)?.focus();
  };
  return <div className="kiosk-showcase container" data-view={view}>
    <div className="kiosk-showcase__switch"><BeforeAfterToggle value={view} onChange={setView} label={storyFrames[chapter].label}/></div>
    <div className="kiosk-showcase__screens">
      {(['before', 'after'] as const).map(side => (
        <div key={side} className="kiosk-showcase__screen" data-active={side === view} inert={side !== view}>
          <BershkaScreen frame={{ ...storyFrames[chapter][side], annotations: false }} controls={false}
            showSequence={false} showVersionLabel={false} step={side === view ? (step.screen ?? current) : 0}/>
        </div>
      ))}
    </div>
    <div className="kiosk-showcase__tabs" role="tablist" aria-label={view === 'before' ? 'Issues in the original' : 'Fixes in the redesign'}>
      {steps.map((item, index) => {
        const Icon = item.icon;
        return <button key={`${view}-${index}`} id={`${tabsId}-tab-${index}`} type="button" role="tab"
          className="kiosk-showcase__tab" aria-selected={index === current} aria-controls={`${tabsId}-panel`}
          tabIndex={index === current ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => onKey(event, index)}>
          <Icon aria-hidden="true" strokeWidth={1.7}/>
          <span>{item.title}</span>
        </button>;
      })}
    </div>
    <div id={`${tabsId}-panel`} className="kiosk-showcase__caption" role="tabpanel" aria-labelledby={`${tabsId}-tab-${current}`} aria-live="polite">
      <p className="kiosk-story__meta"><span data-kind={view === 'before' ? 'issue' : 'solution'}>{view === 'before' ? 'Issue' : 'Solution'}</span>{step.label}</p>
      <p>{step.copy}</p>
    </div>
  </div>;
}
