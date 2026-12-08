'use client';
import { BershkaVersionLabel } from './bershka-version-label';
import type { ReactNode } from 'react';
import { SectionHead } from '@/components/site/section';
type Point = { x: number; y: number; label: string; secondary?: boolean; finding?: 'critical' | 'warning'; note?: string };

const original: Point[] = [
  { x: 65, y: 145, label: 'Red standby', finding: 'critical', note: 'No clear start affordance' },
  { x: 190, y: 145, label: 'Account choices', finding: 'critical', note: 'An account decision precedes the purchase' },
  { x: 340, y: 145, label: 'Review item', finding: 'critical', note: 'Item review happens late' },
  { x: 480, y: 145, label: 'Check basket', finding: 'critical', note: 'The basket shows only a total' },
  { x: 610, y: 145, label: 'Payment options', finding: 'critical', note: 'No terminal instruction or readiness signal' },
  { x: 740, y: 145, label: 'Processing', finding: 'critical', note: 'No meaningful progress feedback' },
  { x: 870, y: 145, label: 'Printing', finding: 'warning', note: 'Printing starts before the VAT decision' },
  { x: 1010, y: 145, label: 'VAT question', finding: 'critical', note: 'The decision arrives after payment' },
  { x: 160, y: 50, label: 'Identify', secondary: true },
  { x: 280, y: 50, label: 'Guest receipt', secondary: true, finding: 'critical', note: 'No account still requests identity' },
  { x: 160, y: 240, label: 'Create form', secondary: true, finding: 'warning', note: 'The keyboard dominates the form' },
  { x: 280, y: 240, label: 'Error / retry', secondary: true, finding: 'critical', note: 'The error offers no cause' },
  { x: 405, y: 50, label: 'Bag choice', secondary: true, finding: 'warning', note: 'The quantity control lacks context' },
  { x: 530, y: 50, label: 'Enlarged photo', secondary: true, finding: 'warning', note: 'Tapping the image opens a photo instead of selecting a bag' },
  { x: 880, y: 240, label: 'Colleague', secondary: true, finding: 'critical', note: 'Tax free checkout becomes staff-dependent' },
  { x: 1010, y: 240, label: 'Thank you', finding: 'critical', note: 'The final message does not explain the remaining physical steps' },
];
const redesigned: Point[] = [
  { x: 65, y: 130, label: 'Place clothes' },
  { x: 220, y: 130, label: 'Review items' },
  { x: 375, y: 130, label: 'Choose bags' },
  { x: 530, y: 130, label: 'Account + receipt' },
  { x: 685, y: 130, label: 'Pay' },
  { x: 840, y: 130, label: 'Alarm removal' },
  { x: 995, y: 130, label: 'Ready to leave' },
  { x: 460, y: 225, label: 'Tax free help', secondary: true },
  { x: 650, y: 225, label: 'Colleague', secondary: true },
];

export const redesignedMainStages = redesigned.filter(point => !point.secondary).map(point => point.label);

function Points({ points }: { points: Point[] }) {
  return <g>{points.map(point => <g key={point.label} className={point.secondary ? 'bf-point bf-point-secondary' : 'bf-point'} data-finding={point.finding || 'none'}>
    <title>{point.note ? `${point.label}: ${point.finding === 'critical' ? 'Critical' : 'Medium'} · ${point.note}` : point.label}</title>
    <circle cx={point.x} cy={point.y} r={point.secondary ? 4 : 5}/>
    <text x={point.x} y={point.y - 17} textAnchor="middle">{point.label}</text>
  </g>)}</g>;
}

function OriginalDiagram() {
  return <svg className="bf-diagram" viewBox="0 0 1120 290" role="img" aria-label="Original: standby leads to account choices before item review. Identify and guest receipt paths reach review; the create form loops through an error. Bag selection detours through an enlarged photo and returns to review. Basket, payment, processing, printing and a late VAT question follow. VAT yes leads to a colleague; no leads to thank you.">
    <g className="bf-primary-lines"><path d="M65 145H190M340 145H1010"/><path d="M1010 145V240"/></g>
    <g className="bf-secondary-lines">
      <path d="M190 145C156 119 142 76 160 50M190 145C231 122 258 77 280 50"/>
      <path d="M160 50C194 73 289 134 340 145M280 50C297 85 326 127 340 145"/>
      <path d="M190 145C151 173 141 209 160 240M160 240H280M280 240C308 273 209 284 160 240M160 240C119 226 117 174 190 145"/>
      <path d="M340 145C357 92 382 58 405 50M405 50H530M530 50C515 14 423 10 405 50M405 50C432 119 396 145 340 145"/>
      <path d="M1010 145C989 199 927 236 880 240M880 240H1010"/>
    </g>
    <Points points={original}/>
  </svg>;
}

function RedesignDiagram() {
  return <svg className="bf-diagram" viewBox="0 72 1120 180" role="img" aria-label="Redesign: place clothes, review items, choose a bag or none, choose member, join or guest and a receipt, pay, remove alarms item by item, and leave when ready. Tax free help is an optional route from review or payment and can involve a colleague before returning to checkout.">
    <g className="bf-primary-lines"><path d="M65 130H995"/></g>
    <g className="bf-secondary-lines"><path d="M220 130C262 204 355 225 460 225M685 130C644 197 560 225 460 225M460 225H650"/></g>
    <Points points={redesigned}/>
  </svg>;
}

function MobileRoute({ type }: { type: 'before' | 'after' }) {
  const steps = type === 'before'
    ? [
      { label: 'Item detected', finding: 'critical' },
      { label: 'Account choices', branch: 'Identify / guest / join ↔ error', finding: 'critical' },
      { label: 'Review item', branch: 'Bag choice ↔ enlarged photo', finding: 'critical' },
      { label: 'Basket → payment', finding: 'critical' },
      { label: 'Processing → printing', finding: 'warning' },
      { label: 'Late VAT question', branch: 'Yes → colleague · No → thank you', finding: 'critical' },
    ]
    : [
      { label: 'Place items → review' },
      { label: 'Bags or none' },
      { label: 'Account + receipt → pay' },
      { label: 'Alarm removal → ready to leave' },
    ];
  return <div className="bf-mobile-route" aria-label={`${type === 'before' ? 'Original' : 'Redesigned'} purchase route`}><ol>{steps.map(step => <li key={step.label} data-finding={'finding' in step ? step.finding : undefined}>
    <span>{step.label}</span>{'branch' in step && step.branch && <small>{step.branch}</small>}
  </li>)}</ol>
    {type === 'after' && <p>Optional: tax free help branches from review or payment and returns to checkout.</p>}
  </div>;
}

export function BershkaFlowMap({ readMore, bare = false }: { readMore?: ReactNode; bare?: boolean }) {
  const figure = <figure className="bf-comparison">
      <figcaption className="sr-only">The original purchase route and the redesigned route</figcaption>
      <div className="bf-variant bf-before"><div className="bf-label-group"><BershkaVersionLabel view="before"/><p className="bf-route-summary">Account choices before review. Tax free help after payment.</p><div className="bf-legend" aria-label="Selected findings: critical, medium, and unmarked route steps"><span><i className="bf-legend-critical"/>Critical</span><span><i className="bf-legend-warning"/>Medium</span><span className="bf-legend-unmarked"><i className="bf-legend-neutral"/>Route step</span></div></div><div className="bf-route-art"><OriginalDiagram/><MobileRoute type="before"/></div></div>
      <div className="bf-variant bf-after"><div className="bf-label-group"><BershkaVersionLabel view="after"/><p className="bf-route-summary">Item review first. Optional help before payment.</p></div><div className="bf-route-art"><RedesignDiagram/><MobileRoute type="after"/></div></div>
    </figure>;
  if (bare) return <div className="bf-map bf-map--bare">{figure}</div>;
  return <section className="section bf-map" id="research" tabIndex={-1} aria-labelledby="bf-title">
    <div className="container">
    <SectionHead id="bf-title" title={<>Comparing the<br/>checkout flows.</>}
      lede="I reconstructed the checkout from reference photos and mapped it against what I saw while working on the shop floor."
      aside={readMore}/>
    {figure}
    </div>
  </section>;
}
