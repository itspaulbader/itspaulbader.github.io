'use client';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function WorkReel() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const manualPause = useRef(false);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    manualPause.current = motion.matches;
    setPaused(motion.matches);
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && !manualPause.current) el.play().catch(() => setPaused(true));
      else el.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && entry.intersectionRatio >= .4; sync(); }, { threshold: .4 });
    observer.observe(el);
    const reduce = () => { manualPause.current = motion.matches; setPaused(motion.matches); sync(); };
    document.addEventListener('visibilitychange',sync); motion.addEventListener('change',reduce);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange',sync); motion.removeEventListener('change',reduce); };
  }, []);
  function toggle() {
    const el = video.current;
    if (!el) return;
    manualPause.current = !el.paused;
    if (el.paused) el.play().catch(() => setFailed(true)); else el.pause();
  }
  return <article className="object-card work-reel work-reel-video" aria-label="Design showreel">
    <video ref={video} src="/video/showreel-placeholder.mp4" poster="/video/showreel-placeholder-poster.webp" muted loop playsInline preload="auto" aria-label="Design showreel placeholder" onPlay={() => setPaused(false)} onPause={() => setPaused(true)} onError={() => setFailed(true)}/>
    {failed ? <a className="reel-fallback" href="#work">Explore the work</a> : <Button variant="ghost" size="icon" className="reel-video-toggle" onClick={toggle} aria-label={paused ? 'Play showreel' : 'Pause showreel'}>{paused ? <Play aria-hidden="true"/> : <Pause aria-hidden="true"/>}</Button>}
  </article>;
}
