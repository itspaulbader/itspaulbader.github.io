'use client';

import { useEffect, useEffectEvent, useId, useRef, useState, type CSSProperties } from 'react';
import { BershkaVersionLabel } from './bershka-version-label';
import { Maximize2, X, Pause, Play } from 'lucide-react';
import { TabsContent } from '@/components/ui/tabs';
import { SegmentedToggle } from '@/components/segmented-toggle';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { bridgeIframeCarouselWheel } from '@/lib/iframe-carousel-wheel';
import { Popover, PopoverTrigger, PopoverContent, PopoverClose } from '@/components/ui/popover';

export type KioskScene = 'start' | 'review' | 'bags' | 'account' | 'payment' | 'release' | 'finish' | 'tax-free' | 'assistance' | 'basket';
export type KioskFrame = { scene: KioskScene; view: 'before' | 'after'; label: string; description: string; demo?: 'tags-stuck' | 'tax-free' | 'original-journey' | 'tray-redesign' | 'join-error' | 'join-redesign'; autoplay?: boolean; annotations?: boolean };
export const bershkaFrames = {
  originalStart: { scene: 'start', view: 'before', label: 'Original · Getting started', description: 'The reconstructed idle screen, before any garments have been detected.' },
  originalAccount: { scene: 'account', view: 'before', label: 'Original · Account choice', description: 'The original membership decision asks the customer to choose an account path before reviewing their purchase.' },
  originalFinish: { scene: 'finish', view: 'before', label: 'Original · Purchase complete', description: 'The reconstructed completion screen at the end of the original purchase.' },
  originalBags: { scene: 'bags', view: 'before', label: 'Original · Bags', description: 'The reconstructed bag selection with small quantity controls.' },
  start: { scene: 'start', view: 'after', label: 'Redesign · Place your items', description: 'Garment placement starts the checkout. The idle screen explains the physical action without an unnecessary Start button.' },
  review: { scene: 'review', view: 'after', label: 'Redesign · Review the basket', description: 'Detected garments, quantities and total are available before the customer commits to the purchase.' },
  account: { scene: 'account', view: 'after', label: 'Redesign · Account & receipt', description: 'Account and receipt options appear with the purchase still in view.' },
  bags: { scene: 'bags', view: 'after', label: 'Redesign · Choose a bag', description: 'Large bag options show size and quantity, with a recommendation and a clear way to continue without a bag.' },
  payment: { scene: 'payment', view: 'after', label: 'Redesign · Payment', description: 'The payment screen directs attention to the card terminal while keeping the total and purchase summary visible.' },
  release: { scene: 'release', view: 'after', label: 'Redesign · Collect your items', description: 'Alarm removal is shown item by item. The screen confirms when everything is ready to collect.' },
  finish: { scene: 'finish', view: 'after', label: 'Redesign · Purchase complete', description: 'The final state confirms the purchase and explains where the receipt can be found.' },
  taxFree: { scene: 'tax-free', view: 'after', label: 'Redesign · Tax free support', description: 'Tax free documents remain available as a separate utility for customers who need them.' },
} satisfies Record<string, KioskFrame>;

const KIOSK_URL = '/prototypes/bershka/index.html';
function screenUrl(frame: KioskFrame) {
  return `${KIOSK_URL}?embed=1&controls=0&annotations=${frame.annotations === false ? 0 : 1}&portfolio=1&interactive=1&loop=${frame.autoplay === false ? '0' : '1'}&screen=${frame.scene}&view=${frame.view}${frame.demo ? `&demo=${frame.demo}` : ''}`;
}
function fullPrototypeUrl(frame: KioskFrame) {
  return `${KIOSK_URL}?annotations=1&interactive=1&screen=${frame.scene}&view=${frame.view}`;
}

type Annotation = { number: string; title: string; body: string; x: number; y: number; category?: string; importance?: string; severity?: string; accent?: string; tint?: string; border?: string };
function annotationColors(note: Annotation): CSSProperties {
  const color = (value: string | undefined, fallback: string) => value && /^#[\da-f]{3,8}$/i.test(value) ? value : fallback;
  return { '--pin-accent': note.severity === 'critical' ? '#ef4444' : 'var(--impact-medium)', '--pin-tint': color(note.tint, '#f5f5f6'), '--pin-border': color(note.border, '#d9dadd') } as CSSProperties;
}

type DemoState = { index:number; playing:boolean; duration:number; tick:number };
function ScreenCanvas({ frame, immediate = false, revision = 0, onSceneChange, command, onDemoChange }: { frame: KioskFrame; immediate?: boolean; revision?: number; onSceneChange?: (scene: string) => void; command?: {type:string; index?:number; nonce:number}; onDemoChange?: (state:DemoState) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (!host.current) return;
    const observer = new IntersectionObserver(([entry]) => iframe.current?.contentWindow?.postMessage({type: 'portfolio:kiosk-visibility', visible: entry.isIntersecting}, window.location.origin));
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  const noteId = useId();
  const [visible, setVisible] = useState(immediate);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    if (!command || loadState !== 'ready') return;
    const win = iframe.current?.contentWindow;
    // 'goto' holds the demo on one step: seek to it, then stop the autoplay there.
    if (command.type === 'portfolio:kiosk-goto') {
      win?.postMessage({type:'portfolio:kiosk-seek',index:command.index},window.location.origin);
      win?.postMessage({type:'portfolio:kiosk-pause'},window.location.origin);
      return;
    }
    win?.postMessage({type:command.type,index:command.index},window.location.origin);
  }, [command, loadState]);
  const [attempt, setAttempt] = useState(0);
  const [notes, setNotes] = useState<Annotation[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    if (iframe.current) return bridgeIframeCarouselWheel(iframe.current);
  }, [frame.scene, frame.view, revision, visible, attempt]);
  // Reset the iframe session before rendering its replacement, not after commit.
  const sessionKey = `${frame.scene}:${frame.view}:${revision}:${visible}:${attempt}`;
  const [previousSession, setPreviousSession] = useState(sessionKey);
  if (sessionKey !== previousSession) {
    setPreviousSession(sessionKey);
    setNotes([]);
    setSelected(null);
    setLoadState('loading');
  }
  const reportDemo = useEffectEvent((state: DemoState) => onDemoChange?.(state));
  const reportScene = useEffectEvent((scene: string) => onSceneChange?.(scene));
  useEffect(() => {
    if (!visible) return;
    const timeout = setTimeout(() => setLoadState('error'), 20000);
    let lastScene = '';
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== iframe.current?.contentWindow) return;
      const data = event.data;
      if (data?.type === 'portfolio:kiosk-demo') { reportDemo({index:data.index,playing:data.playing,duration:data.duration,tick:data.tick}); return; }
      if (data?.type === 'portfolio:kiosk-ready') { clearTimeout(timeout); setLoadState('ready'); return; }
      if (data?.type !== 'portfolio:kiosk-annotations' || !Array.isArray(data.pins)) return;
      const pins = data.pins.filter((pin: Annotation) => typeof pin.title === 'string' && typeof pin.body === 'string' && typeof pin.number === 'string' && Number.isFinite(pin.x) && Number.isFinite(pin.y)).slice(0, 20);
      const scene = `${data.scene}:${pins.map((pin: Annotation) => pin.title).join('|')}`;
      if (scene !== lastScene) { setSelected(null); lastScene = scene; }
      setNotes(data.scene === 'orig-printing' ? [] : pins);
      reportScene(data.scene);
    };
    const close = () => setSelected(null);
    window.addEventListener('message', receive);
    iframe.current?.contentWindow?.postMessage({ type: 'portfolio:kiosk-status' }, window.location.origin);
    // Clicks inside an iframe do not bubble into the parent dismissable layer.
    window.addEventListener('blur', close);
    return () => { clearTimeout(timeout); window.removeEventListener('message', receive); window.removeEventListener('blur', close); };
  }, [frame.scene, frame.view, revision, visible, attempt]);
  useEffect(() => {
    if (immediate || !host.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: '900px 200px' });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, [immediate]);
  return <div ref={host} className="bk-annotated-screen" data-vaul-no-drag>
    <div className="bk-screen-canvas" data-load-state={loadState} aria-busy={loadState === 'loading'}>
      {visible && <iframe ref={iframe} key={`${frame.view}-${frame.scene}-${revision}-${attempt}`} src={screenUrl(frame)} title={`${frame.label} · interactive prototype`} sandbox="allow-scripts allow-same-origin allow-forms allow-popups" loading="eager" onLoad={() => { const win = iframe.current?.contentWindow; win?.postMessage({ type: 'portfolio:kiosk-status' }, window.location.origin); const rect = host.current?.getBoundingClientRect(); win?.postMessage({ type: 'portfolio:kiosk-visibility', visible: !!rect && rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth }, window.location.origin); }} onError={() => setLoadState('error')} tabIndex={loadState === 'ready' ? undefined : -1} aria-hidden={loadState !== 'ready'} inert={loadState !== 'ready'}/>}
      {loadState !== 'ready' && <div className="bk-media-loading">
        {loadState === 'loading' ? <><div className="bk-loading-layout" aria-hidden="true"><Skeleton className="bk-loading-heading"/><div className="bk-loading-main"><Skeleton/><div><Skeleton/><Skeleton/><Skeleton/></div></div></div><span className="bk-loading-label" role="status">Loading interactive preview…</span></> : <div className="bk-loading-error" role="status"><p>The preview couldn’t load.</p><Button variant="outline" onClick={() => setAttempt(value => value + 1)}>Try again</Button></div>}
      </div>}
      {loadState === 'ready' && frame.annotations !== false && <div className="bk-annotation-layer">{notes.map((note, index) => <Popover key={`${note.number}-${note.title}`} open={selected === index} onOpenChange={open => { setSelected(open ? index : null); if (open) iframe.current?.contentWindow?.postMessage({ type: 'portfolio:kiosk-pause' }, window.location.origin); }}>
        <PopoverTrigger asChild><Button variant="outline" className="bk-annotation-pin" style={{ ...annotationColors(note), left: `${Math.max(5, Math.min(95, note.x))}%`, top: `${Math.max(8, Math.min(92, note.y))}%` }} aria-label={`Annotation ${note.number}, ${note.importance || ''} ${note.category || ''}: ${note.title}`}>{note.number}</Button></PopoverTrigger>
        <PopoverContent className="bk-annotation-bubble" data-severity={note.severity} style={annotationColors(note)} side={note.y > 55 ? 'top' : 'bottom'} sideOffset={12} collisionPadding={16} hideWhenDetached aria-labelledby={`${noteId}-${index}`} onOpenAutoFocus={event => event.preventDefault()} onCloseAutoFocus={event => event.preventDefault()}>
          <div className="bk-annotation-meta"><span>{note.category}</span><span className="bk-annotation-importance">{note.importance}</span></div>
          <strong id={`${noteId}-${index}`}>{note.title}</strong><p>{note.body}</p>
          <PopoverClose asChild><Button variant="ghost" size="icon" className="bk-bubble-close" aria-label="Close annotation"><X aria-hidden="true"/></Button></PopoverClose>
        </PopoverContent>
      </Popover>)}</div>}
    </div>
  </div>;
}


type SequenceStep = { label:string; change?:string; detail?:string; tone?:'removed'|'improved' };
function sequenceFor(frame: KioskFrame, branch = 0): SequenceStep[] {
  const step = (label:string, change?:string, detail?:string, tone?:'removed'|'improved'):SequenceStep => ({label,change,detail,tone});
  if (frame.demo === 'original-journey') {
    const start = [step('Standby'),step('Account choice',undefined,'Detecting an item opens account choices.')];
    if (branch === 2) return [...start,step('Sign up form'),step('Enter details'),step('Error','Example path',undefined,'removed'),step('Try again')];
    return [...start,step(branch === 1 ? 'Identify' : 'Receipt details'),step('Review items')];
  }
  if (frame.demo === 'join-redesign') return [step('Choose to join'),step('Phone number'),step('Email & receipt')];
  if (frame.demo === 'join-error') return [step('Join'),step('Enter details'),step('Error'),step('Try again')];
  if (frame.demo === 'tax-free') return [step('Review'),step('Tax free help'),step('Back to review')];
  const routes: Record<string, SequenceStep[]> = {
    'before:start': [step('Standby'),step('Account choice','Too early','Account choice interrupts the purchase before reviewing items.','removed')],
    'after:start': [step('Place items'),step('Review','First','Customers can check the purchase before choosing an account.','improved')],
    'before:review': [step('Item review'),step('Basket','Separate','A second screen repeats the review task.','removed')],
    'after:review': [step('Review purchase','Combined','Items, quantities and total together.','improved')],
    'before:bags': [step('Choose bag'),step('Photo','Detour removed','Opening the image is removed from the redesigned selection path.','removed'),step('Back')],
    'after:bags': [step('Choose bag'),step('Quantity','Direct','Select quantity without leaving the bag screen.','improved'),step('Continue')],
    'before:account': [step('Account choice'),step('Guest details','Required','The guest route still asks for identifying information.','removed')],
    'after:account': [step('Account choice'),step('Guest receipt','Choice restored','A paper receipt is available without entering contact details.','improved'),step('Payment')],
    'before:payment': [step('Pay'),step('Processing'),step('Printing')],
    'after:payment': [step('Pay'),step('Release items','Clearer status','Payment and alarm removal are communicated as distinct stages.','improved')],
    'before:release': [step('Processing'),step('Printing'),step('Tax free','Moved earlier','Tax free help moves before payment in the redesign.','removed'),step('Thank you')],
    'after:release': [step('Release items','Clearer status','Shows alarms being removed, then confirms items are ready.','improved'),step('Confirmation')],
    'before:tax-free': [step('Tax free question'),step('Wait for staff','Dead end','Staff help blocks progress after payment.','removed')],
    'after:tax-free': [step('Tax free help','Optional','Available before payment, with a route back to checkout.','improved'),step('Back to checkout')],
  };
  return routes[`${frame.view}:${frame.scene}`] || [];
}

export function BershkaScreen({ frame, inspectable = true, controls = true, className = '', station = false, showSequence = true, showVersionLabel = true, onProgress, step }: { frame: KioskFrame; inspectable?: boolean; controls?: boolean; className?: string; station?: boolean; showSequence?: boolean; showVersionLabel?: boolean; onProgress?: (index:number, branch:number) => void; /** Hold the demo on this step (scroll-driven stories). */ step?: number }) {
  const [demo,setDemo] = useState<DemoState>({index:0,playing:false,duration:4500,tick:0});
  const [command,setCommand] = useState<{type:string;index?:number;nonce:number}>();
  const send = (type:string,index?:number) => setCommand({type,index,nonce:Date.now()});
  useEffect(() => { if (step !== undefined) setCommand({type:'portfolio:kiosk-goto',index:step,nonce:Date.now()}); }, [step]);
  const branch = 0;
  useEffect(() => { onProgress?.(demo.index, branch); }, [demo.index, branch, onProgress]);
  const sequence = sequenceFor(frame,branch);
  const trayScene = frame.demo === 'original-journey' || frame.demo === 'tray-redesign';
  const stationScene = station || trayScene;
  return <div className={`bk-sequence-screen ${stationScene ? 'bk-tray-scene' : ''}`} data-view={frame.view}>
    {showVersionLabel && (
      <div className="bk-screen-heading">
        <BershkaVersionLabel view={frame.view}/>
      </div>
    )}
    {showSequence && sequence.length > 0 && <div className="bk-step-player">
      <ol className="bk-step-track" aria-label={`${frame.view === 'before' ? 'Original' : 'Redesign'} sequence`}>{sequence.map((step,index)=><li key={step.label} data-tone={step.tone}>
        <Button variant="ghost" className="bk-step" aria-current={demo.index === index ? 'step' : undefined} title={step.detail || `Show ${step.label}`} onClick={()=>send('portfolio:kiosk-seek',index)}>
          <span className="bk-step-line" aria-hidden="true">{demo.index === index && <i key={demo.tick} style={{animationDuration:`${demo.duration}ms`,animationPlayState:demo.playing?'running':'paused'}}/>}</span>
          <span className="bk-step-name">{step.label}</span>{step.change && <span className="bk-step-change">{step.change}</span>}
        </Button>
      </li>)}</ol>
      {sequence.length > 1 && <Button variant="ghost" size="icon" className="bk-step-play" aria-label={demo.playing?'Pause sequence':'Play sequence'} onClick={()=>send(demo.playing?'portfolio:kiosk-pause':'portfolio:kiosk-resume')}>{demo.playing?<Pause aria-hidden="true"/>:<Play aria-hidden="true"/>}</Button>}
    </div>}
    <figure className={`bk-screen ${stationScene ? 'bk-rendered-station' : ''} ${className}`}>
      {stationScene && <div className="bk-station-plates" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- Native calibrated station layers must retain their source dimensions and animation lifecycle. */}
        <img src="/images/materials/bershka-station-empty-v3.png" alt="" width="1536" height="1024" loading="lazy"/>
        {/* eslint-disable-next-line @next/next/no-img-element -- Native calibrated station layers must retain their source dimensions and animation lifecycle. */}
        {frame.view === 'after' && <img className="bk-station-printed-label" src="/images/materials/bershka-station-labeled-v2.webp" alt="" width="1536" height="1024" loading="lazy"/>}
        <img className="bk-station-filled" src="/images/materials/bershka-station-filled-v3.png" alt="" width="1536" height="1024" loading="lazy" key={`${demo.index === 0 ? 'waiting' : 'placed'}-${demo.index === 0 ? demo.tick : 0}`} data-waiting={trayScene && demo.index === 0} style={{animationDuration:`${demo.duration}ms`,animationPlayState:demo.playing?'running':'paused'}}/>
      </div>}
      <div className="bk-pos-device">
        <div className="bk-screen-stage"><ScreenCanvas frame={frame} command={command} onDemoChange={setDemo}/></div>
        {/* eslint-disable-next-line @next/next/no-img-element -- Native calibrated station layers must retain their source dimensions and animation lifecycle. */}
        <img className="bk-pos-support" src="/images/hardware/pos-support.svg" alt="" aria-hidden="true" width="400" height="150"/>
      </div>
      {className.includes('bk-account-station')&&<img className="bk-payment-terminal" src="/images/hardware/payment-terminal.webp" alt="Card payment terminal on the counter" width="768" height="1024"/>}
      {trayScene && <Button variant="ghost" className="bk-bin-replay" aria-label="Add clothes to the tray" onClick={()=>send('portfolio:kiosk-detect')}>{demo.index === 0 && !demo.playing && <span className="bk-tray-prompt">Tap to add clothes <span aria-hidden="true">+</span></span>}</Button>}
      {controls && inspectable && <Button asChild variant="ghost" className="bk-enlarge bk-overlay-enlarge"><a href={fullPrototypeUrl(frame)} target="_blank" rel="noreferrer" aria-label={`Open ${frame.label.toLowerCase()} at full size`}><Maximize2 aria-hidden="true"/><span className="bk-enlarge-label">View full size</span></a></Button>}
    </figure>
    </div>;

}

export function BershkaExcerpt({ frames, className = '', inspectable = true, context, labels, initialView, mobileComparison = false }: { frames: KioskFrame[]; className?: string; inspectable?: boolean; context?: string; labels?: string[]; initialView?: 'before' | 'after'; mobileComparison?: boolean }) {
  const comparison = frames.length > 1 && frames[0].view !== frames[1].view;
  const [selected, setSelected] = useState(initialView === 'before' ? '0' : comparison ? '1' : '0');
  return <div className={`bk-excerpt bk-focused-excerpt ${className}`}>
    {context && <p className="bk-excerpt-context">{context}</p>}
    {comparison && !mobileComparison ? <div className="bk-task-comparison">{frames.map(frame => <div className="bk-task-version" key={`${frame.view}-${frame.scene}`}><BershkaScreen frame={frame} inspectable={inspectable}/></div>)}</div> : frames.length > 1 ? <SegmentedToggle value={selected} onChange={setSelected} className="bk-compare-tabs"
      label={comparison ? 'Compare original and redesign' : 'Follow the checkout sequence'}
      options={frames.map((frame, index) => ({
        value: String(index),
        label: labels?.[index] ?? (comparison
          ? (frame.view === 'before' ? 'Original' : 'Redesign')
          : frame.label.split(' · ')[1]),
      }))}>
      {frames.map((frame, index) => <TabsContent key={`${frame.view}-${frame.scene}`} value={String(index)}><BershkaScreen frame={frame} inspectable={inspectable} showVersionLabel={!comparison || !!labels}/></TabsContent>)}
    </SegmentedToggle> : <BershkaScreen frame={frames[0]} inspectable={inspectable}/>}
  </div>;
}
export const bershkaRailFrames: KioskFrame[][] = [
  [bershkaFrames.originalStart, bershkaFrames.start],
  [bershkaFrames.review, bershkaFrames.account],
  [bershkaFrames.originalBags, bershkaFrames.bags],
  [bershkaFrames.originalFinish, bershkaFrames.finish],
];
export const bershkaHighlightFrames: KioskFrame[] = [bershkaFrames.originalAccount, bershkaFrames.review, bershkaFrames.release, bershkaFrames.start];
