'use client';

import { useState, type CSSProperties } from 'react';
import { MediaImage } from '@/components/media-image';

const IMAGE = '/images/reel/sheer-profile.webp';
// Regions of the 1200 × 684 capture of the public-search profile prototype.
const details = [
  { title: 'Profile summary', copy: 'The handle, bio and Instagram link establish whose account this is. Add to list sits beside them, so a team can save the creator while reviewing the profile.', x: 225, y: 62, w: 670, h: 248 },
  { title: 'Average performance', copy: 'Engagement rate sits beside average Reel plays, likes, comments and shares. The overview gives a quick read. View performance opens the deeper breakdown.', x: 226, y: 387, w: 664, h: 234 },
  { title: 'Creator details', copy: 'Location, content language and topics sit together in a side panel. Gender and age range are explicitly labelled as estimates.', x: 918, y: 61, w: 278, h: 420 },
];

/** Pick a part of the profile; the screen zooms to it. */
export function ProfileExplorer() {
  const [selected, setSelected] = useState(0);
  const d = details[selected];
  const crop = {
    aspectRatio: `${d.w} / ${d.h}`,
    width: `min(100%, ${Math.round(380 * d.w / d.h)}px)`,
    '--img-w': `${(1200 / d.w) * 100}%`,
    '--img-x': `${(-d.x / d.w) * 100}%`,
    '--img-y': `${(-d.y / d.h) * 100}%`,
  } as CSSProperties;
  return <div className="explorer">
    <div className="explorer__list" role="group" aria-label="Parts of the creator profile">
      {details.map((item, index) => <div key={item.title} className="explorer__item" data-active={selected === index}>
        <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.title}<span aria-hidden="true">{selected === index ? '−' : '+'}</span></button>
        {selected === index && <p>{item.copy}</p>}
      </div>)}
    </div>
    <div className="explorer__stage">
      <div className="zoom-frame">
        <div className="zoom-crop" style={crop}>
          <MediaImage src={IMAGE} alt={`${d.title} in the Sheer public-search profile prototype`} width={1200} height={684}/>
        </div>
      </div>
    </div>
  </div>;
}
