'use client';

import { useRef, useState, type ReactNode } from 'react';
import { BadgeCheck, Check, Globe, Headset, Printer, UserRound, type LucideIcon } from 'lucide-react';

/* ───────────── Who uses the kiosk ─────────────
   Shopper groups as seen on the shop floor. Each card leads with a fragment of the kiosk
   that matters most to that group, on its own colour. No stock portraits. */
function Qr() {
  // A fixed, decorative QR-like pattern.
  const cells = '1111111001011111111100000101101000001101110100110101110110111010011010111011011101011101011101100000100100100000111111101010101111111000000001100000000110101110110101101000101001101001001110110101011010001000000001011001010011111110010100101110100000101101001000101011101001011110110111010110100011010101110101001010101001000001011001100110011111110101010101001';
  return <svg className="sh-qr" viewBox="0 0 21 21" aria-hidden="true">
    {[...cells].slice(0, 441).map((c, i) => c === '1' && <rect key={i} x={i % 21} y={Math.floor(i / 21)} width="1" height="1"/>)}
  </svg>;
}

const shoppers: { icon: LucideIcon; name: string; who: string; need: string; broke: string; fix: string; visual: ReactNode }[] = [
  { icon: BadgeCheck, name: 'Members', who: 'Regulars with the MMBRS app.',
    need: 'Identify in one scan and keep the receipt in the app.',
    broke: 'They had to find their QR code before they could see what had been scanned.',
    fix: 'Clothes come first. Members identify afterwards, by QR or phone.',
    visual: <div className="sh-phone"><span className="sh-phone__label">MMBRS</span><Qr/><span className="sh-phone__hint">Scan at the kiosk</span></div> },
  { icon: UserRound, name: 'Guests', who: 'Shoppers who just want to pay and leave.',
    need: 'A receipt without signing up for anything.',
    broke: 'Choosing “no account” still asked for a phone number or email.',
    fix: 'Phone, email and print are equal choices. Print needs no details.',
    visual: <div className="sh-choices"><span>Phone</span><span>Email</span><span className="is-on"><Printer size={15} strokeWidth={1.8}/>Print</span></div> },
  { icon: Globe, name: 'Visitors', who: 'Tourists, often in another language.',
    need: 'Their language, and tax-free help before they pay.',
    broke: 'The tax-free question only came after payment.',
    fix: 'Language is always in the header, and tax-free help is offered before paying.',
    visual: <div className="sh-langs"><span>Dansk</span><span className="is-on">English</span><span>Español</span><span>Deutsch</span><span className="sh-langs__tax">Tax-free help</span></div> },
  { icon: Headset, name: 'Store staff', who: 'Colleagues on the floor, me included.',
    need: 'Shoppers who can finish alone, and clear calls when they can’t.',
    broke: 'Tags, tax-free and errors ended in a wait with no status.',
    fix: 'A request confirms that staff were notified, with the checkout number.',
    visual: <div className="sh-call"><span className="sh-call__icon"><Headset size={18} strokeWidth={1.8}/></span><span><b>A colleague is on the way</b><small>Checkout 04 · Staff notified</small></span></div> },
];

/** One panel at a time, picked with a segmented control. */
export function ShopperTypes() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (index: number, focus = false) => {
    const next = (index + shoppers.length) % shoppers.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };
  const current = shoppers[active];
  return <div className="shoppers">
    <div className="shoppers__tabs" role="tablist" aria-label="Shopper groups">
      {shoppers.map(({ icon: Icon, name }, index) => <button key={name} type="button" role="tab"
        ref={el => { tabs.current[index] = el; }}
        id={`shopper-tab-${index}`} aria-controls="shopper-panel" aria-selected={index === active} tabIndex={index === active ? 0 : -1}
        onClick={() => pick(index)}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') { e.preventDefault(); pick(index + 1, true); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); pick(index - 1, true); }
        }}>
        <Icon size={17} strokeWidth={1.9} aria-hidden="true"/>{name}
      </button>)}
    </div>
    <div className="shopper" id="shopper-panel" role="tabpanel" aria-labelledby={`shopper-tab-${active}`} key={active}>
      <div className="shopper__visual" aria-hidden="true">{current.visual}</div>
      <div className="shopper__body">
        <p className="shopper__tag">{current.name}</p>
        <h4>{current.who}</h4>
        <dl>
          <div><dt>Needs</dt><dd>{current.need}</dd></div>
          <div data-kind="issue"><dt>Where it broke</dt><dd>{current.broke}</dd></div>
          <div data-kind="solution"><dt>In the redesign</dt><dd>{current.fix}</dd></div>
        </dl>
      </div>
    </div>
  </div>;
}

/* ───────────── Heuristic review ─────────────
   Every issue annotated on the original kiosk, grouped by Nielsen's ten heuristics. */
const heuristics: { name: string; count: number; example: string }[] = [
  { name: 'Visibility of system status', count: 10, example: 'Terminal readiness is invisible' },
  { name: 'User control and freedom', count: 8, example: 'Account decision arrives too early' },
  { name: 'Minimalist design', count: 6, example: 'Privacy copy overwhelms the task' },
  { name: 'Error recovery', count: 5, example: 'Error without a cause' },
  { name: 'Recognition over recall', count: 4, example: 'No clear start affordance' },
  { name: 'Help and documentation', count: 4, example: 'Tax-free eligibility is unexplained' },
  { name: 'Consistency and standards', count: 3, example: 'Different choices look the same' },
  { name: 'Flexibility and efficiency', count: 3, example: 'Checkout becomes staff-dependent' },
  { name: 'Error prevention', count: 3, example: 'No inline validation' },
  { name: 'Match with the real world', count: 2, example: 'Internal system language is shown' },
];
const max = Math.max(...heuristics.map(h => h.count));

export function HeuristicReview() {
  return <div className="heur">
    <dl className="heur__stats">
      <div><dt>Screens reviewed</dt><dd>16</dd></div>
      <div><dt>Issues found</dt><dd>48</dd></div>
      <div className="heur__critical"><dt>Rated critical</dt><dd>27</dd></div>
    </dl>
    <div className="heur__chart">
      <p className="heur__chart-title">Issues per heuristic</p>
      <ol className="heur__bars">
        {heuristics.map((h, i) => <li key={h.name} className={i < 2 ? 'is-top' : undefined}>
          <span className="heur__name">{h.name}</span>
          <span className="heur__bar" aria-hidden="true"><i style={{ width: `${(h.count / max) * 100}%` }}/></span>
          <strong className="heur__count">{h.count}</strong>
          <span className="heur__example">{h.example}</span>
        </li>)}
      </ol>
    </div>
  </div>;
}

/* ───────────── Kiosk system ─────────────
   The redesign's rules, drawn from the prototype's own styles. */
export function KioskSystem() {
  return <div className="ks">
    <figure className="ks-tile ks-tile--wide ks-anatomy">
      <div className="ks-anatomy__stage">
        <div className="ks-card" aria-hidden="true">
          <span className="ks-card__eyebrow">No account<i className="ks-pin">1</i></span>
          <strong className="ks-card__title">Continue as guest<i className="ks-pin">2</i></strong>
          <span className="ks-card__copy">Check out without signing up and choose how to receive your receipt.<i className="ks-pin">3</i></span>
          <span className="ks-card__arrow">→<i className="ks-pin">4</i></span>
        </div>
        <ol className="ks-anatomy__notes">
          <li><b>Eyebrow</b> says who the choice is for. 12 px caps.</li>
          <li><b>Title</b> names the action in the shopper’s words. 22 px.</li>
          <li><b>Copy</b> states the consequence before the tap. 15 px.</li>
          <li><b>Arrow</b> marks the whole card as one 290 px target.</li>
        </ol>
      </div>
      <figcaption>Anatomy of a choice card</figcaption>
    </figure>

    <figure className="ks-tile ks-tile--wide ks-tile--dark">
      <ol className="ks-steps" aria-hidden="true">
        <li className="done"><i><Check size={14} strokeWidth={2.6}/></i>Items</li>
        <li className="done"><i><Check size={14} strokeWidth={2.6}/></i>Bags</li>
        <li className="current"><i>3</i>Account</li>
        <li><i>4</i>Payment</li>
        <li><i>5</i>Collect</li>
      </ol>
      <figcaption>Five steps, always in view. Shoppers see what’s done, where they are and what’s left.</figcaption>
    </figure>

    <figure className="ks-tile ks-palette">
      <ul className="ks-swatches" role="list">
        <li style={{ background: 'oklch(14.5% 0 0)' }}><span>Ink</span></li>
        <li style={{ background: 'oklch(55.6% 0 0)' }}><span>Grey</span></li>
        <li style={{ background: 'oklch(92.2% 0 0)' }}><span>Line</span></li>
        <li style={{ background: '#fff' }}><span>White</span></li>
        <li className="is-ok" style={{ background: 'oklch(52.7% 0.154 150.069)' }}><span>Ready</span></li>
      </ul>
      <figcaption><b>One palette.</b> Black, white and grey carry the interface. Green appears only when something is ready.</figcaption>
    </figure>

    <figure className="ks-tile ks-type">
      <p className="ks-type__hero" aria-hidden="true">Aa</p>
      <ul role="list">
        <li><span>Display</span><small>48</small></li>
        <li><span>Title</span><small>22</small></li>
        <li><span>Body</span><small>15</small></li>
        <li><span>Label</span><small>12</small></li>
      </ul>
      <figcaption><b>Four sizes.</b> Nothing else.</figcaption>
    </figure>

    <figure className="ks-tile ks-targets">
      <ul role="list" aria-hidden="true">
        <li><span className="ks-btn ks-btn--primary" style={{ height: 60 }}>Pay 199,00 DKK</span><small>60</small></li>
        <li><span className="ks-btn" style={{ height: 52 }}>← Back</span><small>52</small></li>
        <li><span className="ks-btn ks-btn--quiet" style={{ height: 48 }}>Help</span><small>48</small></li>
      </ul>
      <figcaption><b>Big enough to hit.</b> Nothing under 48 px.</figcaption>
    </figure>
  </div>;
}
