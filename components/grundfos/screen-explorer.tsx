'use client';

import { useState } from 'react';
import { MediaImage } from '@/components/media-image';

const source = '/images/grundfos/source/';
const screens = [
  { label: 'Sign in', image: 'login', copy: 'Attendees registered with their company Microsoft account. A confirmation screen explained that an email would arrive when the guide was available.' },
  { label: 'Today', image: 'home', copy: 'Today opened on the day’s agenda. Selecting a session brought its time, speaker and venue map into the same view.' },
  { label: 'Week', image: 'week', copy: 'The week view grouped the programme by day and location. Inside each day, sessions were organised into morning, afternoon and evening.' },
  { label: 'Colleagues', image: 'colleagues', copy: 'A searchable directory paired names with faces. Opening a profile revealed the person’s role, department and introduction.' },
  { label: 'Sign out', image: 'logout', copy: 'Signing out had its own confirmation. Attendees could return to the guide if they tapped it by mistake.' },
] as const;

/** The original mockup boards, one view at a time. The boards' baked-in captions are cropped off. */
export function ScreenExplorer() {
  const [selected, setSelected] = useState(0);
  const screen = screens[selected];
  return <div className="explorer">
    <div className="explorer__list" role="group" aria-label="Original app mockups">
      {screens.map((item, index) => <div key={item.image} className="explorer__item" data-active={selected === index}>
        <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}<span aria-hidden="true">{selected === index ? '−' : '+'}</span></button>
        {selected === index && <p aria-live="polite">{item.copy}</p>}
      </div>)}
    </div>
    <div className="explorer__stage">
      <div className="figure board-crop">
        <MediaImage key={screen.image} src={source + screen.image + '.webp'} width={1800} height={1274} alt={`${screen.label} mockups from the original Grundfos case study`}/>
      </div>
    </div>
  </div>;
}
