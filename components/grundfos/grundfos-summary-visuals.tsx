import { CalendarClock, QrCode, RefreshCw } from 'lucide-react';

// Small drawn fragments of the guide for the summary carousel, in the same style as the Bershka summary.
// Purely decorative: each card's title and text carry the meaning.

export function SignInVisual() {
  return <div className="cv-stack">
    <span className="cv-icon gfv-ms" aria-hidden="true"><i/><i/><i/><i/></span>
    <span className="cv-button">Sign in with Microsoft</span>
  </div>;
}

export function ProgrammeVisual() {
  return <div className="cv-panel">
    <div className="cv-row"><span className="cv-swatch gfv-blue"><CalendarClock/></span><span className="cv-row__text"><b>Driving Innovation in IT</b><small>09:00 · Room B2</small></span></div>
    <span className="cv-status gfv-status"><RefreshCw/>Updated from Excel</span>
  </div>;
}

export function SessionVisual() {
  return <div className="cv-panel gfv-mapcard">
    <img src="/images/grundfos/event-map.png" alt="" width={346} height={175} loading="lazy"/>
    <span className="cv-row__text"><b>Address</b><small>Poul Due Jensens Vej 21, 8850 Bjerringbro</small></span>
  </div>;
}

const faces = [
  { id: 'david', name: 'David Lee', text: 'I specialize in designing cloud solutions that scale with business growth.' },
  { id: 'rachel', name: 'Rachel Adams', text: 'With over 15 years in data privacy, I’m committed to helping organizations…' },
];

export function FaceVisual() {
  return <div className="cv-panel">
    {faces.map(f => <div className="cv-row gfv-person" key={f.id}>
      <img src={`/images/grundfos/${f.id}.png`} alt="" width={52} height={52} loading="lazy"/>
      <span className="cv-row__text"><b>{f.name}</b><small>{f.text}</small></span>
    </div>)}
  </div>;
}

export function QrVisual() {
  return <div className="cv-stack">
    <span className="cv-icon"><QrCode/></span>
    <span className="cv-chip">Scan to open the guide</span>
  </div>;
}
