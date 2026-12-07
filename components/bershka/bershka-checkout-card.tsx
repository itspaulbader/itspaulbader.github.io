'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { Pause, Play, ThumbsDown, ThumbsUp } from 'lucide-react';
import { stories, type StoryId } from './bershka-checkout-stories';
import { paintGarment } from './bershka-garment-motion';
import css from './bershka-checkout-card.module.css';

const art = '/images/bershka-friction';

export function CheckoutCard({ id, active, onActivate }: {
  id: StoryId; active: boolean; onActivate: () => void;
}) {
  const story = stories[id];
  const card = useRef<HTMLElement>(null);
  const garment = useRef<HTMLImageElement>(null);
  const frameRefs = useRef<(HTMLIFrameElement | null)[]>([]);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const position = useRef(0);
  const [step, setStep] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const near = useInView(card, {once: true, margin: '400px'});
  const visible = useInView(card, {amount: .25});
  const after = step >= story.split;
  const phase = after ? 1 : 0;
  const feedback = story.reactions.find(([from, to]) => step >= from && step < to)?.[2];
  const caption = story.cues.findLast(([from]) => step >= from)?.[1];

  const paint = useCallback((value: number) => {
    position.current = value;
    setStep(Math.floor(value));
    if (card.current && garment.current) paintGarment(card.current, garment.current, id, value);
    const fill = [Math.min(value / story.split, 1), Math.max(0, (value - story.split) / (story.steps - story.split))];
    bars.current.forEach((bar, i) => { if (bar) bar.style.transform = 'scaleX(' + fill[i] + ')'; });
  }, [id, story]);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPaused(preference.matches);
    const syncVisibility = () => setHidden(document.hidden);
    syncMotion();
    syncVisibility();
    preference.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    const size = new ResizeObserver(() => paint(position.current));
    if (card.current) size.observe(card.current);
    return () => {
      size.disconnect();
      preference.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, [paint]);

  useEffect(() => {
    if (!active) { paint(0); return; }
    if (paused || hidden || !visible || loaded < 2) return;
    let previous: number | null = null;
    let handle: number;
    const tick = (now: number) => {
      if (previous !== null) paint((position.current + (now - previous) / 500) % story.steps);
      previous = now;
      handle = requestAnimationFrame(tick);
    };
    handle = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(handle);
  }, [active, hidden, loaded, paint, paused, story.steps, visible]);

  useEffect(() => {
    frameRefs.current[phase]?.contentWindow?.postMessage({type: story.message, step}, location.origin);
  }, [step, phase, loaded, story.message]);

  return <div className={css.frame}>
    <article className={css.card} ref={card} data-story={id} aria-label={story.label}>
      {id === 'tags' && <div className={css.exit} aria-hidden="true"><div className={css.gates}>
        <img src={art + '/exit.webp'} alt="" loading="lazy"/><i/><i/>
      </div></div>}
      <div className={css.copy}><span>{story.label}</span><h3>{story.headings[phase]}</h3></div>
      <div className={css.device}>
        <div className={css.bezel}><div className={css.display}>
          {near && (['before','after'] as const).map((view, i) => <iframe key={view}
            ref={node => { frameRefs.current[i] = node; }}
            src={'/prototypes/bershka/index.html?embed=1&controls=0&annotations=0&interactive=1&portfolio=1&loop=0&view=' + view + '&screen=' + story.screen + '&card-demo=' + story.demo}
            title={view + ' ' + story.label.toLowerCase()} hidden={i !== phase}
            tabIndex={active ? 0 : -1} onLoad={() => setLoaded(n => n + 1)}/>)}
        </div></div>
        <img className={css.support} src="/images/hardware/pos-support.svg" alt=""/>
        <span className={css.reaction} data-state={feedback || ''} aria-hidden="true">
          {feedback === 'question' ? (step >= 10 ? '??' : '?') : feedback === 'down' ? <ThumbsDown/> : <ThumbsUp/>}
        </span>
      </div>
      {(id === 'start' || id === 'tags') && <img ref={garment} className={css.garment} src={art + '/garment.webp'} alt="" draggable={false} loading="lazy"/>}
      <div className={css.footer}>
        <div className={css.caption}>{caption}</div>
        <div className={css.playback} role="group" aria-label={story.label + ' playback'}>
          {['Before','After'].map((name,i) => <button type="button" key={name} data-view={name.toLowerCase()} className={css.phase} aria-pressed={phase === i}
            onClick={() => { onActivate(); paint(i ? story.split : 0); }}>
            <span className={css.track}><i ref={node => { bars.current[i] = node; }}/></span><span className={css.phaseLabel}>{name}</span>
          </button>)}
          <button type="button" className={css.pause} aria-label={paused ? 'Resume playback' : 'Pause playback'}
            onClick={() => { onActivate(); setPaused(p => !p); }}>{paused ? <Play/> : <Pause/>}</button>
        </div>
      </div>
    </article>
  </div>;
}
