import { CalendarClock, MapPin, QrCode, RefreshCw } from 'lucide-react';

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
  return <div className="cv-panel">
    <div className="cv-row"><span className="cv-row__text"><b>Room B4</b><small>Moved from B2</small></span><span className="cv-swatch gfv-blue"><MapPin/></span></div>
    <svg className="gfv-plan" viewBox="0 0 240 90" aria-hidden="true">
      <rect x="1" y="1" width="238" height="88" rx="10" className="gfv-plan__floor"/>
      {[['B1', 10], ['B2', 66], ['B3', 122]].map(([r, x]) => <g key={r as string}><rect x={x as number} y="10" width="50" height="30" rx="5" className="gfv-plan__room"/><text x={(x as number) + 25} y="29">{r}</text></g>)}
      <rect x="178" y="10" width="52" height="70" rx="5" className="gfv-plan__target"/><text x="204" y="49" className="gfv-plan__label">B4</text>
      <path d="M38 64 H150 Q162 64 162 52 V48 Q162 45 168 45 H176" className="gfv-plan__route"/>
      <circle cx="38" cy="64" r="5" className="gfv-plan__you"/>
    </svg>
  </div>;
}

export function FaceVisual() {
  return <div className="cv-panel">
    {[['SJ', 'Sarah Johnson', 'Speaker'], ['DL', 'David Lee', 'Speaker']].map(([i, n, r]) => <div className="cv-row" key={n}>
      <span className="gfv-avatar">{i}</span><span className="cv-row__text"><b>{n}</b><small>{r}</small></span>
    </div>)}
  </div>;
}

export function QrVisual() {
  return <div className="cv-stack">
    <span className="cv-icon"><QrCode/></span>
    <span className="cv-chip">Scan to open the guide</span>
  </div>;
}
