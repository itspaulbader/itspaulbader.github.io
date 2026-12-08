'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BershkaVersionLabel } from './bershka-version-label';
import { BershkaNotices } from './bershka-notices';

import { BeforeAfterToggle } from '@/components/before-after-toggle';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerDescription, DrawerHandle, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { BershkaScreen, bershkaFrames as frames, type KioskFrame } from './bershka-excerpts';
import { BershkaFlowMap } from './bershka-flow-map';
import { BershkaIssueRail } from './bershka-issue-rail';
import { SectionHead } from '@/components/site/section';

type View = 'before' | 'after';
type ChapterSide = { title: [string, string]; frame: KioskFrame };
type Chapter = {
  heading: string;
  lede: string;
  toggleLabel: string;
  before: ChapterSide;
  after: ChapterSide;
};

export const chapters: Record<'begin' | 'finish', Chapter> = {
  begin: {
    heading: 'Account choices interrupted the purchase.',
    lede: 'The original asked shoppers to sign in, join or continue as a guest before they could see what had been scanned. The redesign shows the clothes first.',
    toggleLabel: 'Compare the start of checkout',
    before: {
      title: ['Account choice before', 'item review.'],
      frame: {...frames.originalStart, demo: 'original-journey', annotations: false},
    },
    after: {
      title: ['Item review before', 'account choice.'],
      frame: {...frames.start, demo: 'tray-redesign', annotations: false},
    },
  },
  finish: {
    heading: 'Guide shoppers beyond payment.',
    lede: 'Paying wasn’t the end. Receipts printed, a VAT question arrived late and security tags were still being removed. The redesign explains each remaining step.',
    toggleLabel: 'Compare the end of checkout',
    before: {
      title: ['Payment confirmation', 'without clear next steps.'],
      frame: {scene: 'release', view: 'before', label: 'Original · Finishing checkout', description: 'Processing, printing and the VAT question precede the thank you screen.'},
    },
    after: {
      title: ['Tag removal guidance', 'before the final confirmation.'],
      frame: frames.release,
    },
  },
};

export function ComparisonSide({chapter, view}: {chapter: keyof typeof chapters; view: View}) {
  const {title, frame} = chapters[chapter][view];
  const [progress, setProgress] = useState({step: 0, branch: 0});
  const track = useCallback((step: number, branch: number) => setProgress({step, branch}), []);
  return <div data-slot="tabs" data-view={view} className="bj-immersive-layout bj-finish-moment">
    <div className="bj-immersive-copy bj-comparison-desktop-heading">
      <BershkaVersionLabel view={view}/>
      <h3>{title[0]}<br/>{title[1]}</h3>
    </div>
    <div className="bj-immersive-visual bj-material">
      <BershkaScreen station frame={frame} controls={false} showVersionLabel={false} onProgress={track}/>
    </div>
    <BershkaNotices chapter={chapter} kind={view === 'before' ? 'issue' : 'solution'} {...progress}/>
  </div>;
}

function CheckoutComparison({chapter}: {chapter: keyof typeof chapters}) {
  const [view, setView] = useState<View>('before');
  const content = chapters[chapter];
  return <section className={`section bj-finish-group${chapter === 'begin' ? ' bj-opening-comparison' : ' section--band'}`}
    id={`journey-${chapter}`} aria-labelledby={`${chapter}-title`} tabIndex={-1}>
    <div className="container"><SectionHead id={`${chapter}-title`} title={content.heading} lede={content.lede}/></div>
    <div className="bj-comparison-mobile-heading">
      <h3>{content[view].title.join(' ')}</h3>
      <BeforeAfterToggle value={view} onChange={setView} label={content.toggleLabel}/>
    </div>
    <div className="bj-finish-comparison" data-mobile-view={view}>
      <ComparisonSide chapter={chapter} view="before"/>
      <ComparisonSide chapter={chapter} view="after"/>
    </div>
  </section>;
}

export function ResearchNote() {
  return <Drawer direction="bottom" shouldScaleBackground={false}><DrawerTrigger asChild><button type="button" className="btn btn--secondary btn--sm">How I reconstructed it</button></DrawerTrigger><DrawerContent className="case-detail-sheet bj-route-sheet" overlayClassName="case-detail-backdrop"><div className="case-sheet-toolbar"><DrawerHandle className="case-sheet-handle" preventCycle aria-label="Drag down to close"/></div><div className="case-sheet-scroll"><div className="case-sheet-inner"><DrawerHeader className="case-sheet-heading"><DrawerTitle>How I reconstructed and reviewed the checkout.</DrawerTitle><DrawerDescription>Three months on the shop floor, followed by an independent redesign, not a commissioned UX project.</DrawerDescription></DrawerHeader><div className="bj-route-sheet-grid">
    <section><h3>What I worked from</h3><p>Everyday customer interactions while working in store, plus reference photos used to reconstruct the original screens. These were informal observations, not a structured usability study.</p><p>I mapped the main route and its branches to see where customers had to decide, repeat a step or wait for help.</p></section>
    <section><h3>How I interpreted it</h3><p>The pattern suggested avoidable mental effort during the purchase and weak feedback at the finish. My hypothesis is that repeated confusion also made important instructions easier to dismiss.</p><p>The concept addresses those patterns. Whether it reduces hesitation or missed steps still needs testing with shoppers and working hardware.</p></section>
  </div><p className="bj-route-sheet-note">Membership and digital receipts remain business goals. The concept uses patterns that could be explored across other Inditex brands.</p></div></div></DrawerContent></Drawer>;
}
export function BershkaJourney() {
  const [accountView, setAccountView] = useState<'before' | 'after'>('before');
  const accountScroll = useRef<{x:number;y:number}|null>(null);
  const changeAccountView = (next:'before'|'after') => {
    accountScroll.current={x:window.scrollX,y:window.scrollY};
    setAccountView(next);
  };
  useLayoutEffect(()=>{
    const position=accountScroll.current;
    if(!position)return;
    window.scrollTo({left:position.x,top:position.y,behavior:'instant'});
    accountScroll.current=null;
  },[accountView]);

  const layout = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = layout.current;
    if (!root) return;
    const visual = root.querySelector<HTMLElement>('.bj-immersive-visual');
    if (!visual) return;
    const update = () => {
      const screen = visual.querySelector('.bk-screen-stage')?.getBoundingClientRect();
      const bounds = visual.getBoundingClientRect();
      if (screen) root.style.setProperty('--pos-support-height', `${2 * (bounds.top + bounds.height / 2 - screen.top - screen.height / 2)}px`);
    };
    const observer = new ResizeObserver(update); observer.observe(visual); update();
    return () => observer.disconnect();
  }, []);
  return <div ref={layout} className="bj-journey">
    <BershkaFlowMap readMore={<ResearchNote/>}/>
    <CheckoutComparison chapter="begin"/>
    <section data-view={accountView} className="section bj-account-scene" id="journey-choose" aria-labelledby="review-title" tabIndex={-1}>
      <div className="container bj-account-content">
        <SectionHead id="review-title" title="Account and receipt choices, together."
          lede={<div className="bj-account-description" aria-live="polite">
            <p data-active={accountView === 'before'}>Guest checkout still asked for contact details before customers could continue.</p>
            <p data-active={accountView === 'after'}>After reviewing their items and adding or skipping a bag, shoppers can sign in, join or continue as a guest, then choose a receipt.</p>
          </div>}
          aside={<BeforeAfterToggle value={accountView} onChange={changeAccountView} label="Compare account choices"/>}/>
        <div className="bj-account-device">
          {[frames.originalAccount, frames.account].map(frame => (
            <div key={frame.view} className="bj-account-panel" data-active={accountView === frame.view}
              inert={accountView !== frame.view}>
              <BershkaScreen station className="bk-account-station" frame={{...frame, annotations:true, autoplay:false}} controls={false} showSequence={false} showVersionLabel={false}/>
            </div>
          ))}
        </div>
      </div>
    </section>
    <BershkaIssueRail/>
    <CheckoutComparison chapter="finish"/>
  </div>;
}
