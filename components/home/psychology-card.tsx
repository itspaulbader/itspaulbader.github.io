'use client';

import { useEffect, useId, useRef, useState } from 'react';

const head = 'M89 220 L89 186 C64 170 46 146 46 111 C46 66 76 37 120 37 C162 37 189 66 189 101 L205 130 Q209 137 198 139 L188 140 L188 157 Q188 175 171 175 L151 175 L151 220 Z';
const thought = 'M83 123 C58 104 78 65 105 77 C123 84 108 112 92 103 C74 93 103 54 131 68 C162 84 153 115 129 110 C104 105 116 76 142 86 C166 95 174 123 152 132 C128 143 108 125 119 113 C132 98 151 120 137 140 C120 165 87 154 84 137 C80 116 105 111 106 132 C107 153 125 167 150 156';

export function PsychologyCard() {
  const card = useRef<HTMLElement>(null);
  const [moving, setMoving] = useState(false);
  const id = useId().replaceAll(':', '');
  useEffect(() => {
    const element = card.current;
    if (!element) return;
    let visible = false;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMoving(visible && !preference.matches && document.visibilityState === 'visible');
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: .15 });
    observer.observe(element);
    preference.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); preference.removeEventListener('change', update); document.removeEventListener('visibilitychange', update); };
  }, []);
  return <article ref={card} className="object-card psychology-card mind-card" data-moving={moving}>
    <div className="mind-object" aria-hidden="true"><svg viewBox="0 0 250 230" fill="none">
      <defs><linearGradient id={`${id}-head`} x1="56" y1="42" x2="194" y2="210" gradientUnits="userSpaceOnUse"><stop stopColor="#d8edff"/><stop offset=".55" stopColor="#a5cefb"/><stop offset="1" stopColor="#6e9cde"/></linearGradient><filter id={`${id}-glow`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter></defs>
      <path className="mind-silhouette" d={head} fill={`url(#${id}-head)`}/>
      <path className="mind-trace" d={thought}/>
      <path className="mind-light mind-light-halo" d={thought} pathLength="100" filter={`url(#${id}-glow)`}/>
      <path className="mind-light" d={thought} pathLength="100"/>
    </svg></div>
    <div className="mind-copy"><h2>Why do we do<br/> what we do?</h2></div>
  </article>;
}
