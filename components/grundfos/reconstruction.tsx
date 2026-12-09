'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ThemeToggle } from '@/components/site/theme';
import { GrundfosDemo } from './demo';
import { GrundfosPrototype } from './prototype';
import { parseStartView, type StartView } from './data';

/** Static export has no server-side search params, so the start view is read on the client. */
export function GrundfosReconstruction() {
  const [state, setState] = useState<{ view: StartView; embed: boolean } | null>(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setState({ view: parseStartView(params.get('view') ?? undefined), embed: params.get('embed') === '1' });
  }, []);
  if (!state) return <main className="gf-preview" aria-busy="true"/>;
  if (state.embed) return <main className="summit-embedded" data-bg={new URLSearchParams(window.location.search).get('bg') ?? 'band'}><GrundfosPrototype initialView={state.view}/></main>;
  return <main className="gf-preview">
    <header className="gf-review">
      <a className="text-link" href="/work/grundfos"><ArrowLeft aria-hidden="true" size={16}/>Back to the case study</a>
      <h1>Grundfos event guide</h1>
      <p>Explore the schedule, week overview and colleague directory. These clickable screens reconstruct the original Power Apps design in an iPhone XS Max–style frame.</p>
      <details>
        <summary>About this reconstruction</summary>
        <p>The saved Figma screens provide Today, Monday’s agenda and Sarah’s full profile. Other days, event agendas and full profiles show only the information available in those references.</p>
        <p>The first event ends at 10:00 in the schedule and 12:00 in its detail. Monday also has overlapping afternoon times. Those source differences remain visible for review.</p>
        <p>Names, portraits and programme text come from the mockups; they are not a verified employee directory or current event programme. Login and registration are simulated. No credentials or emails are collected.</p>
      </details>
      <div className="gf-review__toggle"><ThemeToggle/></div>
    </header>
    <GrundfosDemo initialView={state.view} accountScreens/>
  </main>;
}
