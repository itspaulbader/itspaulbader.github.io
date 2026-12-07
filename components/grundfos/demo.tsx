'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { GrundfosPrototype } from './prototype';
import type { StartView } from './data';

export function GrundfosDemo({ initialView = 'today', accountScreens = false }: { initialView?: StartView; accountScreens?: boolean }) {
  const [view, setView] = useState(initialView);
  const [revision, setRevision] = useState(0);
  const options: { view: StartView; label: string }[] = [{ view: 'today', label: 'Today' }, { view: 'week', label: 'Week' }, { view: 'people', label: 'Colleagues' }, ...(accountScreens ? [{ view: 'login' as const, label: 'Login' }, { view: 'registered' as const, label: 'Waiting screen' }] : [])];
  return <div className="gf-demo"><div className="gf-demo-controls" role="group" aria-label="Start a prototype flow">{options.map(option => <button key={option.view} onClick={() => { setView(option.view); setRevision(value => value + 1); }}>{option.label}</button>)}<button onClick={() => setRevision(value => value + 1)} aria-label="Restart prototype"><RotateCcw size={15}/></button></div><GrundfosPrototype key={`${view}-${revision}`} initialView={view}/></div>;
}
