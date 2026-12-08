import { ArrowDown, Check, Globe, Minus, Plus, ReceiptText, Shirt } from 'lucide-react';

// Small fragments of the redesigned kiosk, used in the summary grid instead of full screens.
// Purely decorative: each card's title and text carry the meaning.

export function TrayVisual() {
  return <div className="cv-tray">
    <span className="cv-tray__arrow"><ArrowDown/></span>
    <span className="cv-tray__basket"/>
    <span className="cv-chip">Place all items in the tray</span>
  </div>;
}

export function ReviewVisual() {
  return <div className="cv-panel">
    <div className="cv-row"><span className="cv-swatch"><Shirt/></span><span className="cv-row__text"><b>Skirt</b><small>Ready to review</small></span></div>
    <span className="cv-status"><i/>1 item detected</span>
  </div>;
}

export function BagVisual() {
  return <div className="cv-panel cv-panel--row">
    <span className="cv-row__text"><b>Medium bag</b><small>4,00 DKK each</small></span>
    <span className="cv-stepper"><span><Minus/></span><b>1</b><span className="is-on"><Plus/></span></span>
  </div>;
}

export function TaxFreeVisual() {
  return <div className="cv-stack">
    <span className="cv-icon"><Globe/></span>
    <span className="cv-button">Shopping tax free?</span>
  </div>;
}

export function AlarmVisual() {
  return <div className="cv-panel">
    {['Skirt', 'T-shirt'].map(item => <div className="cv-row" key={item}>
      <span className="cv-row__text"><b>{item}</b><small>Alarm removed</small></span>
      <span className="cv-check"><Check/></span>
    </div>)}
  </div>;
}

export function ReceiptVisual() {
  return <div className="cv-stack">
    <span className="cv-icon"><ReceiptText/></span>
    <span className="cv-toggle"><span>Paper receipt</span><i/></span>
  </div>;
}
