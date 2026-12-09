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
    <div className="gfv-map" aria-hidden="true"><i/></div>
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
