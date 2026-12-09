/* An accurate iOS status bar: time in the system font, Dynamic Island, signal, Wi‑Fi and battery glyphs. */
export function IosSignal() {
  return <svg viewBox="0 0 18 12" width="18" height="12" aria-hidden="true" fill="currentColor">
    <rect x="0" y="7.5" width="3" height="4.5" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/>
    <rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/>
  </svg>;
}
export function IosWifi() {
  return <svg viewBox="0 0 16 12" width="16" height="12" aria-hidden="true" fill="currentColor">
    <path d="M8 2.3c2.4 0 4.6.9 6.2 2.5l1.3-1.3A11 11 0 0 0 8 .4 11 11 0 0 0 .5 3.5l1.3 1.3A8.8 8.8 0 0 1 8 2.3Z"/>
    <path d="M8 5.7c1.5 0 2.8.6 3.8 1.5l1.3-1.3A7.3 7.3 0 0 0 8 3.8a7.3 7.3 0 0 0-5.1 2.1l1.3 1.3C5.2 6.3 6.5 5.7 8 5.7Z"/>
    <path d="M8 9.1c.6 0 1.1.2 1.5.6L8 11.6 6.5 9.7c.4-.4.9-.6 1.5-.6Z"/>
  </svg>;
}
export function IosBattery() {
  return <svg viewBox="0 0 27 13" width="27" height="13" aria-hidden="true" fill="currentColor">
    <rect x="0.5" y="0.5" width="22" height="12" rx="3.8" fill="none" stroke="currentColor" opacity="0.4"/>
    <rect x="2.5" y="2.5" width="18" height="8" rx="2.2"/>
    <path d="M24.5 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2Z" opacity="0.45"/>
  </svg>;
}
export function IosStatusBar({ time = '9:41', className = '' }: { time?: string; className?: string }) {
  return <div className={`ios-status ${className}`} aria-hidden="true">
    <span className="ios-status__time">{time}</span>
    <i className="ios-status__island"/>
    <span className="ios-status__icons"><IosSignal/><IosWifi/><IosBattery/></span>
  </div>;
}
