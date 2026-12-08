'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Check, CircleHelp, ListOrdered, PackageCheck, Printer, ReceiptText, ScanLine, ShoppingBag, Tags, Timer, UserRoundX, type LucideIcon } from 'lucide-react';
import { BeforeAfterToggle } from '@/components/before-after-toggle';
import { BershkaScreen, bershkaFrames as frames } from './bershka-excerpts';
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
      <BeforeAfterToggle value={view} onChange={setView} label={chapters[chapter].toggleLabel}/>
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

type StoryStep = { label: string; title: string; copy: string; icon: LucideIcon };
// Each step matches one state of the kiosk demo, in order, so scrolling to a card can show that screen.
const stories: Record<keyof typeof chapters, Record<View, StoryStep[]>> = {
  begin: {
    before: [
      { label: 'Standby', icon: CircleHelp, title: 'Unclear starting action', copy: 'A red standby screen with no clear way to begin. Shoppers weren’t sure what to do first.' },
      { label: 'Account choice', icon: ListOrdered, title: 'Account before purchase', copy: 'Placing an item opens a membership decision before shoppers have seen what was scanned.' },
      { label: 'Receipt details', icon: UserRoundX, title: 'Guest still asks for details', copy: 'Even the no-account route asks for a phone number or email before continuing.' },
      { label: 'Review items', icon: ShoppingBag, title: 'Items come last', copy: 'Only after all of that do shoppers see the clothes they are paying for.' },
    ],
    after: [
      { label: 'Place items', icon: ScanLine, title: 'Clear first action', copy: 'The screen tells shoppers to place their clothes in the tray, with the tray shown on screen.' },
      { label: 'Review items', icon: PackageCheck, title: 'Purchase first', copy: 'Every detected item and the total appear straight away, before any account choice.' },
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
      { label: 'Release items', icon: Tags, title: 'Alarm removal is visible', copy: 'Item-by-item progress shows why the clothes need to stay in the tray.' },
      { label: 'Confirmation', icon: Check, title: 'Clear to collect', copy: 'The final screen tells shoppers when they can take their items and leave.' },
    ],
  },
};

/**
 * Scroll-driven comparison: the kiosk stays pinned while step cards scroll past it.
 * The card in the middle of the viewport decides which screen the kiosk shows.
 */
export function KioskStory({ chapter }: { chapter: keyof typeof chapters }) {
  const [view, setView] = useStableSwitch('before');
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const steps = stories[chapter][view];
  const longest = Math.max(stories[chapter].before.length, stories[chapter].after.length);
  const current = Math.min(active, steps.length - 1);

  useEffect(() => {
    const cards = [...(list.current?.querySelectorAll<HTMLElement>('[data-step]') ?? [])];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
    }, { rootMargin: window.matchMedia('(max-width: 900px)').matches ? '-68% 0px -32% 0px' : '-50% 0px -50% 0px' });
    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, [view]);

  return <div className="kiosk-story" data-view={view} style={{ '--story-steps': longest } as CSSProperties}>
    <div className="kiosk-story__stage">
      <div className="kiosk-story__switch"><BeforeAfterToggle value={view} onChange={setView} label={chapters[chapter].toggleLabel}/></div>
      <div className="kiosk-story__screens">
        {(['before', 'after'] as const).map(side => (
          <div key={side} className="kiosk-story__screen bj-immersive-visual bj-material" data-active={side === view} inert={side !== view}>
            <BershkaScreen station frame={{ ...chapters[chapter][side].frame, annotations: false }} controls={false}
              showSequence={false} showVersionLabel={false} step={side === view ? current : 0}/>
          </div>
        ))}
      </div>
    </div>
    <ol ref={list} className="kiosk-story__steps" aria-label={view === 'before' ? 'Original checkout, step by step' : 'Redesigned checkout, step by step'}>
      {steps.map((step, index) => {
        const Icon = step.icon;
        return <li key={`${view}-${step.label}`} data-step={index} className="kiosk-story__step" data-active={index === current}>
          <article className="kiosk-story__card" data-kind={view === 'before' ? 'issue' : 'solution'}>
            <p className="kiosk-story__meta"><span>{String(index + 1).padStart(2, '0')}</span>{step.label}</p>
            <Icon className="kiosk-story__icon" aria-hidden="true" strokeWidth={1.7}/>
            <span className="kiosk-story__kind">{view === 'before' ? 'Issue' : 'Solution'}</span>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </article>
        </li>;
      })}
    </ol>
  </div>;
}
