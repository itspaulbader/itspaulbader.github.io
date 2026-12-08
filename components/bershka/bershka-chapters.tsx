'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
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
