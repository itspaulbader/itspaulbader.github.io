import { BadgeCheck, Globe, Headset, UserRound, type LucideIcon } from 'lucide-react';

/* ───────────── Who uses the kiosk ─────────────
   Shopper groups as seen on the shop floor. Icons, not stock portraits. */
const shoppers: { icon: LucideIcon; name: string; who: string; need: string; broke: string }[] = [
  { icon: BadgeCheck, name: 'Members', who: 'Regulars with the MMBRS app.',
    need: 'Identify in one scan and keep the receipt in the app.',
    broke: 'They had to find their QR code before they could see what had been scanned.' },
  { icon: UserRound, name: 'Guests', who: 'Shoppers who just want to pay and leave.',
    need: 'A receipt without signing up for anything.',
    broke: 'Choosing “no account” still asked for a phone number or email.' },
  { icon: Globe, name: 'Visitors', who: 'Tourists, often in another language.',
    need: 'Their language, and tax-free help before they pay.',
    broke: 'The tax-free question only came after payment.' },
  { icon: Headset, name: 'Store staff', who: 'Colleagues on the floor, me included.',
    need: 'Shoppers who can finish alone, and clear calls when they can’t.',
    broke: 'Tags, tax-free and errors ended in a wait with no status.' },
];

export function ShopperTypes() {
  return <ul className="shoppers" role="list">
    {shoppers.map(({ icon: Icon, name, who, need, broke }) => <li key={name} className="shopper">
      <span className="shopper__icon" aria-hidden="true"><Icon size={22} strokeWidth={1.7}/></span>
      <h4>{name}</h4>
      <p className="shopper__who">{who}</p>
      <dl>
        <div><dt>Needs</dt><dd>{need}</dd></div>
        <div><dt>Where it broke</dt><dd>{broke}</dd></div>
      </dl>
    </li>)}
  </ul>;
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
      <div><dt>Rated critical</dt><dd>27</dd></div>
    </dl>
    <ol className="heur__bars" aria-label="Issues per heuristic">
      {heuristics.map(h => <li key={h.name}>
        <span className="heur__name">{h.name}</span>
        <span className="heur__bar" aria-hidden="true"><i style={{ width: `${(h.count / max) * 100}%` }}/></span>
        <strong className="heur__count">{h.count}</strong>
        <span className="heur__example">e.g. {h.example}</span>
      </li>)}
    </ol>
  </div>;
}

/* ───────────── Kiosk system ─────────────
   The redesign's rules, drawn from the prototype's own styles. */
export function KioskSystem() {
  return <div className="ks">
    <figure className="ks-tile ks-tile--wide ks-anatomy">
      <div className="ks-anatomy__stage">
        <div className="ks-card" aria-hidden="true">
          <span className="ks-card__eyebrow">No account</span>
          <strong className="ks-card__title">Continue as guest</strong>
          <span className="ks-card__copy">Check out without signing up and choose how to receive your receipt.</span>
          <span className="ks-card__arrow">→</span>
        </div>
        <ol className="ks-anatomy__notes">
          <li><b>Eyebrow</b> says who the choice is for, 12 px caps.</li>
          <li><b>Title</b> names the action in the shopper’s words, 22 px.</li>
          <li><b>Copy</b> states the consequence before the tap, 15 px.</li>
          <li><b>Arrow</b> marks the whole card as one 290 px target.</li>
        </ol>
      </div>
      <figcaption>Anatomy of a choice card</figcaption>
    </figure>

    <figure className="ks-tile ks-tile--wide">
      <ol className="ks-steps" aria-hidden="true">
        <li className="done"><i/>Items</li>
        <li className="done"><i/>Bags</li>
        <li className="current"><i>3</i>Account</li>
        <li><i>4</i>Payment</li>
        <li><i>5</i>Collect</li>
      </ol>
      <ul className="ks-legend" role="list">
        <li><i className="done"/>Done</li>
        <li><i className="current"/>Now</li>
        <li><i/>Still to come</li>
      </ul>
      <figcaption>Five steps, always in view</figcaption>
    </figure>

    <figure className="ks-tile">
      <ul className="ks-swatches" role="list">
        <li><i style={{ background: 'oklch(14.5% 0 0)' }}/><b>Ink</b>Text, primary actions</li>
        <li><i style={{ background: 'oklch(55.6% 0 0)' }}/><b>Grey</b>Supporting copy</li>
        <li><i style={{ background: 'oklch(92.2% 0 0)' }}/><b>Line</b>Borders, rail</li>
        <li><i style={{ background: '#fff' }}/><b>White</b>Every screen</li>
        <li><i style={{ background: 'oklch(52.7% 0.154 150.069)' }}/><b>Green</b>Only for “ready”</li>
      </ul>
      <figcaption>One palette, colour only for status</figcaption>
    </figure>

    <figure className="ks-tile">
      <ul className="ks-type" role="list">
        <li style={{ fontSize: 48, letterSpacing: '-.05em', lineHeight: 1 }}>Display<small>48</small></li>
        <li style={{ fontSize: 22, fontWeight: 700 }}>Title<small>22</small></li>
        <li style={{ fontSize: 15 }}>Body copy<small>15</small></li>
        <li style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase' }}>Label<small>12</small></li>
      </ul>
      <figcaption>Four type sizes</figcaption>
    </figure>

    <figure className="ks-tile">
      <ul className="ks-targets" role="list">
        <li><i style={{ height: 60 }}/><b>60</b>Primary</li>
        <li><i style={{ height: 52 }}/><b>52</b>Secondary</li>
        <li><i style={{ height: 48 }}/><b>48</b>Minimum</li>
      </ul>
      <figcaption>Touch targets in pixels</figcaption>
    </figure>
  </div>;
}
