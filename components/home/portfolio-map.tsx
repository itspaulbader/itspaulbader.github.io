'use client';

import { MediaImage } from '@/components/media-image';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { holdToDrag, type DragPoint } from '@/lib/hold-to-drag';
import { createGlobeRenderer, globeGeometry, type GlobeRenderer } from '@/lib/globe-renderer';

const radians = Math.PI / 180;
const initialLatitude = 29 * radians;
const homeLongitude = 12.5683 * radians;
const homeLatitude = 55.6761 * radians;
const clampLatitude = (value: number) => Math.max(-65 * radians, Math.min(75 * radians, value));

export function EarthLocationCard() {
  const scene = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const container = scene.current, mount = surface.current, marker = pin.current, input = controls.current;
    if (!container || !mount || !marker || !input) return;
    setReady(false); setFailed(false);
    const timeout = setTimeout(() => setFailed(true), 20000);
    let renderer: GlobeRenderer | undefined;
    let cancelled = false, visible = false, introPending = true;
    let latitude = initialLatitude, longitude = homeLongitude;
    let frame = 0, previousTime = 0, velocityX = 0, velocityY = 0;
    let intro: { time: number; latitude: number; longitude: number; duration: number } | null = null;
    let drag: { pointer: number; x: number; y: number; time: number } | null = null;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = preference.matches;
    const draw = () => {
      const width = container.clientWidth, height = container.clientHeight;
      if (!renderer || !width || !height) return;
      renderer.draw({ width, height, latitude, longitude });
      // Project Copenhagen using the same camera as the texture; hide it on the far side.
      const delta = homeLongitude - longitude;
      const x = Math.cos(homeLatitude) * Math.sin(delta);
      const y = Math.sin(homeLatitude) * Math.cos(latitude) - Math.cos(homeLatitude) * Math.cos(delta) * Math.sin(latitude);
      const z = Math.sin(homeLatitude) * Math.sin(latitude) + Math.cos(homeLatitude) * Math.cos(delta) * Math.cos(latitude);
      const { radius, cx, cy } = globeGeometry(width, height);
      marker.style.left = `${cx + radius*x}px`;
      marker.style.top = `${cy - radius*y}px`;
      marker.style.opacity = String(Math.min(1, Math.max(0, z/.12)));
    };
    const tick = (time: number) => {
      frame = 0;
      const elapsed = Math.min(32, previousTime ? time-previousTime : 16);
      previousTime = time;
      if (intro) {
        const progress = Math.min(1, (time-intro.time)/intro.duration);
        const ease = 1-Math.pow(1-progress, 3);
        latitude = intro.latitude + (initialLatitude-intro.latitude)*ease;
        longitude = intro.longitude + (homeLongitude-intro.longitude)*ease;
        if (progress === 1) intro = null;
      } else if (!drag && !reduced) {
        longitude += velocityX*elapsed;
        latitude = clampLatitude(latitude+velocityY*elapsed);
        const friction = Math.pow(.9, elapsed/16.67);
        velocityX *= friction; velocityY *= friction;
      }
      draw();
      if (visible && (intro || (!drag && Math.abs(velocityX)+Math.abs(velocityY) > .000025))) frame = requestAnimationFrame(tick);
    };
    const schedule = () => { if (!frame && renderer) frame = requestAnimationFrame(tick); };
    const stop = () => { intro = null; velocityX = 0; velocityY = 0; previousTime = 0; };
    const reveal = () => {
      if (!renderer || !visible || !introPending) return;
      introPending = false;
      if (!reduced) {
        latitude = initialLatitude - 3*radians; longitude = homeLongitude - 10*radians;
        intro = { time: performance.now(), latitude, longitude, duration: 1400 };
      }
      schedule();
    };
    const reset = () => {
      stop(); introPending = false;
      // Take the shortest route home after repeated complete rotations.
      longitude = homeLongitude + Math.atan2(Math.sin(longitude-homeLongitude), Math.cos(longitude-homeLongitude));
      if (reduced) { latitude = initialLatitude; longitude = homeLongitude; }
      else intro = { time: performance.now(), latitude, longitude, duration: 700 };
      schedule();
    };
    const down = (event: DragPoint) => {
      if (!renderer || drag) return false;
      stop(); introPending = false;
      drag = { pointer: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
      input.dataset.dragging = 'true';
      return true;
    };
    const move = (event: DragPoint) => {
      if (!drag || event.pointerId !== drag.pointer) return;
      const elapsed = Math.max(8, event.timeStamp-drag.time);
      const dx = -(event.clientX-drag.x)*2.6/container.clientWidth;
      const dy = (event.clientY-drag.y)*2.1/container.clientHeight;
      longitude += dx; latitude = clampLatitude(latitude+dy);
      velocityX = Math.max(-.004, Math.min(.004, dx/elapsed));
      velocityY = Math.max(-.002, Math.min(.002, dy/elapsed));
      drag = { pointer: drag.pointer, x: event.clientX, y: event.clientY, time: event.timeStamp };
      schedule();
    };
    const up = (event: DragPoint) => {
      if (!drag || event.pointerId !== drag.pointer) return;
      if (reduced || event.type !== 'pointerup' || event.timeStamp-drag.time > 100) velocityX = velocityY = 0;
      drag = null;
      delete input.dataset.dragging;
      schedule();
    };
    const key = (event: KeyboardEvent) => {
      if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(event.key)) return;
      event.preventDefault(); event.stopPropagation(); stop(); introPending = false;
      if (event.key === 'Home') { reset(); return; }
      const step = (event.shiftKey ? 15 : 7)*radians;
      if (event.key === 'ArrowLeft') longitude += step;
      if (event.key === 'ArrowRight') longitude -= step;
      if (event.key === 'ArrowUp') latitude = clampLatitude(latitude-step);
      if (event.key === 'ArrowDown') latitude = clampLatitude(latitude+step);
      schedule();
    };
    const motionChange = () => {
      reduced = preference.matches;
      if (reduced) { if (intro) { latitude = initialLatitude; longitude = homeLongitude; } stop(); schedule(); }
    };
    const visibility = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .15;
      if (visible) { reveal(); schedule(); }
      else { cancelAnimationFrame(frame); frame = 0; stop(); }
    }, { threshold: .15 });
    visibility.observe(container);
    const resize = new ResizeObserver(schedule); resize.observe(container);
    const disposeDrag = holdToDrag(input, { start: down, move, end: up });
    input.addEventListener('keydown', key);
    input.addEventListener('dblclick', reset);
    preference.addEventListener('change', motionChange);
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      clearTimeout(timeout);
      try { renderer = createGlobeRenderer(image); } catch { setFailed(true); return; }
      setFailed(false);
      renderer.canvas.className = 'earth-canvas';
      renderer.canvas.setAttribute('aria-hidden', 'true');
      mount.appendChild(renderer.canvas);
      draw(); setReady(true); reveal();
    };
    image.onerror = () => { if (!cancelled) { clearTimeout(timeout); setFailed(true); } };
    image.src = '/images/earth-texture.png';
    return () => {
      cancelled = true; clearTimeout(timeout); cancelAnimationFrame(frame); visibility.disconnect(); resize.disconnect();
      disposeDrag(); cancelAnimationFrame(frame);
      input.removeEventListener('keydown', key);
      input.removeEventListener('dblclick', reset); preference.removeEventListener('change', motionChange);
      renderer?.dispose(); renderer?.canvas.remove();
    };
  }, [attempt]);

  return <article className={`object-card earth-scene${ready ? ' is-ready' : ''}`}>
    <div className="earth-view" ref={scene} aria-busy={!ready && !failed}>
      {!ready && <div className="earth-loading" role="status">{failed ? <div className="earth-loading-error"><p>The globe couldn’t load.</p><Button variant="outline" onClick={() => setAttempt(value => value + 1)}>Try again</Button></div> : <><div className="earth-loading-sphere" aria-hidden="true"/><span className="sr-only">Loading globe…</span></>}</div>}
      <div className="earth-surface" ref={surface} />
      <div className="earth-pin" ref={pin} aria-hidden="true">
        <span className="earth-pin-avatar portrait-avatar"><MediaImage src="/images/paul-avatar.jpg" alt="" draggable={false}/></span>
        <span className="earth-pin-stem"/><span className="earth-pin-dot"/>
      </div>
    </div>
    <div ref={controls} className="earth-interaction" data-globe-interaction tabIndex={ready ? 0 : -1} style={{ pointerEvents: ready ? 'auto' : 'none' }} role="group" aria-roledescription="interactive globe" aria-label="Rotate the globe. Drag or use arrow keys to explore. On touchscreens, hold briefly before rotating; swipe normally to browse the cards. Press Home or double click to return to Copenhagen." />
    <div className="earth-location"><h2>Copenhagen,<br/>Denmark.</h2></div>
    <span className="sr-only">Paul is in Copenhagen, Denmark. Satellite imagery: NASA/Goddard Space Flight Center Scientific Visualization Studio.</span>
  </article>;
}
