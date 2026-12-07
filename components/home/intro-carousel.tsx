'use client';

import { MediaImage } from '@/components/media-image';
import { useEffect, useState, useRef, useMemo } from 'react';
import { ChevronLeft } from 'lucide-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { EarthLocationCard } from './portfolio-map';
import { WorkReel } from './work-reel';
import { PsychologyCard } from './psychology-card';
import { experience } from '@/content/site';
import { Button } from '@/components/ui/button';
import { CarouselPagination } from '@/components/carousel-pagination';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';

export function IntroCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [reduced, setReduced] = useState(false);
  const plugins = useMemo(() => [WheelGesturesPlugin({ forceWheelAxis: 'x' })], []);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);


  return <Carousel setApi={setApi} plugins={plugins}
    opts={{ align: 'start', containScroll: 'trimSnaps', skipSnaps: true, duration: reduced ? 0 : 25,
      watchDrag: (_, event) => event.type === 'touchstart' || !(event.target instanceof Element && event.target.closest('[data-globe-interaction], [data-badge-interaction]')) }}
    className="intro-carousel" aria-label="A little about Paul" tabIndex={0}>
    <CarouselContent className="intro-track">
      <CarouselItem className="intro-slide work-reel-slide" aria-label="1 of 5: Selected work"><WorkReel/><p className="intro-description"><strong>I design digital products.</strong> My work spans UX, UI and art direction, from the first user flow to the final visual details.</p></CarouselItem>
      <CarouselItem className="intro-slide desk-slide" aria-label="2 of 5: Experience"><ExperienceCard/><p className="intro-description"><strong>I’ve been designing for over five years.</strong> I’ve worked with e-commerce and creator startups as well as larger companies like Grundfos.</p></CarouselItem>
      <CarouselItem className="intro-slide map-slide" aria-label="3 of 5: Copenhagen"><EarthLocationCard/><p className="intro-description"><strong>I’m based in Copenhagen.</strong> Denmark has been home for nine years.</p></CarouselItem>
      <CarouselItem className="intro-slide psychology-slide" aria-label="4 of 5: Psychology and research"><PsychologyCard/><p className="intro-description"><strong>I’m curious about how people think.</strong> When someone hesitates, I like to ask what they expected to happen.</p></CarouselItem>
      <CarouselItem className="intro-slide music-slide" aria-label="5 of 5: Music"><MusicCard/><p className="intro-description"><strong>I write and produce pop and dance music.</strong> Tap the waveform to try the drum pads.</p></CarouselItem>
    </CarouselContent>
    <CarouselPagination api={api} label="Introduction"/>
  </Carousel>;
}

function ExperienceCard() {
  return <article className="object-card cv-scene"><div className="cv-paper">
    <header><h2>Experience</h2></header>
    <ol className="career-timeline">{experience.map(({company, role, dates, logo}) =>
      <li key={company}>
        <span className={`career-logo ${company === 'Make Influence' || company === 'Custimy' ? 'career-logo-round' : ''}`} aria-hidden="true">{logo ? <MediaImage src={logo} alt="" draggable={false}/> : <span>NL</span>}</span>
        <div className="career-copy"><strong>{company}</strong><span>{role}</span></div>
        <span className="career-dates">{dates.replace(/[–—-]/g, ' to ')}</span>
      </li>
    )}</ol>
  </div></article>;
}
function MusicCard() {
  const [flipped, setFlipped] = useState(false);
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const hasFlipped = useRef(false);
  useEffect(() => {
    if (!hasFlipped.current) return;
    (flipped ? backButton : frontButton).current?.focus({ preventScroll: true });
  }, [flipped]);
  const flip = () => { hasFlipped.current = true; setFlipped(value => !value); };
  return <article className="object-card music-card">
    <div className={`music-flipper${flipped ? ' is-flipped' : ''}`}>
      <div className="music-face music-introduction" aria-hidden={flipped} inert={flipped}>
        <h2>I design music, too.</h2>
        <div className="sound-sculpture" aria-hidden="true">{[20,32,48,66,84,100,82,58,40,64,90,72,50,34,20].map((height,i) => <span key={i} style={{height:`${height}%`,animationDelay:`${i * -.08}s`}}/>)}</div>
        <button ref={frontButton} type="button" className="music-play-surface" aria-label="Open the drum pads" onClick={flip}/>
      </div>
      <div className="music-face music-instrument" aria-hidden={!flipped} inert={!flipped}>
        <Button ref={backButton} variant="ghost" className="music-back" onClick={flip}><ChevronLeft aria-hidden="true" size={15}/>Back</Button>
        <MusicPads/>
      </div>
    </div>
  </article>;
}

// Random noise is generated only when a pad is played, never during rendering.
function createPadNoise(ctx: AudioContext, duration: number) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}
function MusicPads(){const audio=useRef<AudioContext|null>(null);const [hit,setHit]=useState('');const [volume,setVolume]=useState(.6);const timer=useRef<ReturnType<typeof setTimeout>|null>(null);useEffect(()=>()=>{audio.current?.close();if(timer.current)clearTimeout(timer.current)},[]);async function play(name:string){try{const ctx=audio.current??new AudioContext();audio.current=ctx;await ctx.resume();const time=ctx.currentTime;const gain=ctx.createGain();const master=ctx.createGain();master.gain.value=volume;gain.connect(master);master.connect(ctx.destination);if(name==='Kick'||name==='Tone'){const osc=ctx.createOscillator();osc.type='sine';osc.frequency.setValueAtTime(name==='Kick'?145:261.63,time);if(name==='Kick')osc.frequency.exponentialRampToValueAtTime(42,time+.18);gain.gain.setValueAtTime(.22,time);gain.gain.exponentialRampToValueAtTime(.001,time+.3);osc.connect(gain);osc.start(time);osc.stop(time+.32)}else{const duration=name==='Hat'?.055:.16;const buffer=createPadNoise(ctx,duration);const noise=ctx.createBufferSource();noise.buffer=buffer;const filter=ctx.createBiquadFilter();filter.type='highpass';filter.frequency.value=name==='Hat'?7500:1700;noise.connect(filter);filter.connect(gain);gain.gain.setValueAtTime(.12,time);gain.gain.exponentialRampToValueAtTime(.001,time+duration);noise.start(time)}setHit(name);if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setHit(''),180)}catch{setHit('')}}return <div className="music-scene"><div className="pad-device"><div className="device-topline"><span>PB / SOUND STUDIO</span><span className="device-led" aria-hidden="true"/></div><div className="pad-display"><span>{hit?`Playing ${hit.toLowerCase()}`:'Ready when you are'}</span><strong>Make something.</strong><div className="meter" aria-hidden="true">{Array.from({length:20},(_,i)=><i key={i} className={hit?'lit':''} style={{height:8+(i*13%24)}}/>)}</div></div><div className="drum-pads">{['Kick','Snare','Hat','Tone'].map(name=><Button key={name} className={hit===name?'pad-hit':''} aria-label={`Play ${name.toLowerCase()} sound`} onClick={()=>play(name)}>{name}</Button>)}</div><label className="volume-control"><span>Volume</span><input aria-label="Music pad volume" type="range" min="0" max="1" step=".05" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label></div></div>}
