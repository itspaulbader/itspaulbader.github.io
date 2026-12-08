'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import { BadgeCheck, Check, Globe, Headset, Plus, UserRound, type LucideIcon } from 'lucide-react';

/* ───────────── Who uses the kiosk ─────────────
   Shopper groups as seen on the shop floor. Each card leads with a fragment of the kiosk
   that matters most to that group, on its own colour. No stock portraits. */
const shoppers: { icon: LucideIcon; name: string; who: string; need: string; broke: string; fix: string; visual: ReactNode }[] = [
  { icon: BadgeCheck, name: 'Members', who: 'Regulars with the MMBRS app.',
    need: 'Identify in one scan and keep the receipt in the app.',
    broke: 'They had to find their QR code before they could see what had been scanned.',
    fix: 'Clothes come first. Members identify afterwards, by QR or phone.',
    visual: <img src="/images/bershka-shoppers/member.webp" alt="The redesigned kiosk asking members to scan their MMBRS QR code" width={800} height={600} loading="lazy"/> },
  { icon: UserRound, name: 'Guests', who: 'Shoppers who just want to pay and leave.',
    need: 'A receipt without signing up for anything.',
    broke: 'Choosing “no account” still asked for a phone number or email.',
    fix: 'Phone, email and print are equal choices. Print needs no details.',
    visual: <img src="/images/bershka-shoppers/guest.webp" alt="The redesigned receipt choice with Email and Print shown as equal options" width={800} height={600} loading="lazy"/> },
  { icon: Globe, name: 'Visitors', who: 'Tourists, often in another language.',
    need: 'Their language, and tax-free help before they pay.',
    broke: 'The tax-free question only came after payment.',
    fix: 'Language is always in the header, and tax-free help is offered before paying.',
    visual: <img src="/images/bershka-shoppers/taxfree.webp" alt="The redesigned tax-free screen listing three steps before payment" width={800} height={600} loading="lazy"/> },
  { icon: Headset, name: 'Store staff', who: 'Colleagues on the floor, me included.',
    need: 'Shoppers who can finish alone, and clear calls when they can’t.',
    broke: 'Tags, tax-free and errors ended in a wait with no status.',
    fix: 'A request confirms that staff were notified, with the checkout number.',
    visual: <img src="/images/bershka-shoppers/staff.webp" alt="The redesigned staff screen saying a colleague is on the way, checkout 04" width={800} height={600} loading="lazy"/> },
];

/** Product-page gallery: one tall card per group with its kiosk screen. The plus turns the card over to
    what the group needed, where the original failed them and what the redesign does instead. */
export function ShopperTypes() {
  const [open, setOpen] = useState<number | null>(null);
  return <ul className="shoppers" aria-label="Shopper groups" data-reveal>
    {shoppers.map(({ icon: Icon, name, who, need, broke, fix, visual }, i) => {
      const isOpen = open === i;
      const id = `shopper-${i}`;
      return <li key={name} className="shopper" data-open={isOpen} style={{ '--i': i } as CSSProperties}>
        <div className="shopper__front" inert={isOpen}>
          <p className="shopper__tag"><Icon size={16} strokeWidth={1.9} aria-hidden="true"/>{name}</p>
          <h4>{who}</h4>
          <div className="shopper__visual">{visual}</div>
        </div>
        <dl id={id} className="shopper__back" inert={!isOpen}>
          <p className="shopper__tag"><Icon size={16} strokeWidth={1.9} aria-hidden="true"/>{name}</p>
          <div><dt>Needs</dt><dd>{need}</dd></div>
          <div data-kind="issue"><dt>Where it broke</dt><dd>{broke}</dd></div>
          <div data-kind="solution"><dt>In the redesign</dt><dd>{fix}</dd></div>
        </dl>
        <button type="button" className="shopper__toggle" aria-expanded={isOpen} aria-controls={id}
          aria-label={isOpen ? `Close ${name}` : `More about ${name.toLowerCase()}`} onClick={() => setOpen(isOpen ? null : i)}>
          <Plus aria-hidden="true" strokeWidth={2.4}/>
        </button>
      </li>;
    })}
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
  return <div className="heur" data-reveal>
    <dl className="heur__stats">
      <div><dt>Screens reviewed</dt><dd data-count="16">16</dd></div>
      <div><dt>Issues found</dt><dd data-count="48">48</dd></div>
      <div className="heur__critical"><dt>Rated critical</dt><dd data-count="27">27</dd></div>
    </dl>
    <div className="heur__chart">
      <p className="heur__chart-title">Issues per heuristic</p>
      <ol className="heur__bars">
        {heuristics.map((h, i) => <li key={h.name} className={i < 2 ? 'is-top' : undefined} style={{ '--i': i } as CSSProperties}>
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
    <figure className="ks-tile ks-tile--wide ks-anatomy" data-reveal>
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

    <figure className="ks-tile ks-tile--wide ks-tile--dark" data-reveal>
      <ol className="ks-steps" aria-hidden="true">
        <li className="done"><i><Check size={14} strokeWidth={2.6}/></i>Items</li>
        <li className="done"><i><Check size={14} strokeWidth={2.6}/></i>Bags</li>
        <li className="current"><i>3</i>Account</li>
        <li><i>4</i>Payment</li>
        <li><i>5</i>Collect</li>
      </ol>
      <figcaption>Five steps, always in view. Shoppers see what’s done, where they are and what’s left.</figcaption>
    </figure>

    <figure className="ks-tile ks-palette" data-reveal>
      <ul className="ks-swatches" role="list">
        <li style={{ background: 'oklch(14.5% 0 0)' }}><span>Ink</span></li>
        <li style={{ background: 'oklch(55.6% 0 0)' }}><span>Grey</span></li>
        <li style={{ background: 'oklch(92.2% 0 0)' }}><span>Line</span></li>
        <li style={{ background: '#fff' }}><span>White</span></li>
        <li className="is-ok" style={{ background: 'oklch(52.7% 0.154 150.069)' }}><span>Ready</span></li>
      </ul>
      <figcaption><b>One palette.</b> Black, white and grey carry the interface. Green appears only when something is ready.</figcaption>
    </figure>

    <figure className="ks-tile ks-type" data-reveal style={{ '--d': 1 } as CSSProperties}>
      <p className="ks-type__hero" aria-hidden="true">Aa</p>
      <ul role="list">
        <li><span>Display</span><small>48</small></li>
        <li><span>Title</span><small>22</small></li>
        <li><span>Body</span><small>15</small></li>
        <li><span>Label</span><small>12</small></li>
      </ul>
      <figcaption><b>Four sizes.</b> Nothing else.</figcaption>
    </figure>

    <figure className="ks-tile ks-targets" data-reveal style={{ '--d': 2 } as CSSProperties}>
      <ul role="list" aria-hidden="true">
        <li><span className="ks-btn ks-btn--primary" style={{ height: 60 }}>Pay 199,00 DKK</span><small>60</small></li>
        <li><span className="ks-btn" style={{ height: 52 }}>← Back</span><small>52</small></li>
        <li><span className="ks-btn ks-btn--quiet" style={{ height: 48 }}>Help</span><small>48</small></li>
      </ul>
      <figcaption><b>Big enough to hit.</b> Nothing under 48 px.</figcaption>
    </figure>
  </div>;
}
