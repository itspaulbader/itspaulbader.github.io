'use client';

/* The Bershka chapters' data, poured into the shared section layouts in components/site/product-sections.tsx. */

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CardCarousel, DetailList, IconCards, Questions } from '@/components/site/product-sections';
import { shoppers, heuristics } from './bershka-research';
import { points, Shot } from './bershka-account-options';

export { CardCarousel as AltCardCarousel, Questions as AltQuestions };

/* User groups: icon cards whose plus opens what each group needed, where it broke and the fix. */
export function AltShopperCards() {
  return <IconCards label="Kiosk user groups" items={shoppers.map(({ icon: Icon, name, who, need, broke, fix }) => ({
    icon: <Icon/>, name, lede: who,
    parts: [{ title: 'What they needed.', body: need }, { title: 'Where it broke.', body: broke }, { title: 'In the redesign.', body: fix }],
  }))}/>;
}

/* Top problems: the three heuristics that held half of the 48 issues. */
const topProblems = [
  { count: 10, title: 'The kiosk didn’t say what was happening.', heuristic: 'Visibility of system status',
    examples: [
      ['Payment', 'No instruction for the card terminal, and no sign of when it was ready.'],
      ['Processing', 'No meaningful progress while the payment went through.'],
      ['Basket', 'Only a total, not what had been scanned.'],
      ['Thank you', 'The last screen didn’t explain the steps left: the alarm tags and the bag.'],
    ],
    fix: 'Every step says what is happening and what to do next. The terminal shows when it is ready, in Bershka’s blue.' },
  { count: 8, title: 'Shoppers couldn’t change course.', heuristic: 'User control and freedom',
    examples: [
      ['Account choice', 'An account decision came before the purchase.'],
      ['Guest receipt', 'Choosing no account still asked for an email or phone number.'],
      ['Tax free', 'The question came after payment, once the receipt was already printing.'],
      ['Help', 'Tax free checkout depended on finding a colleague.'],
    ],
    fix: 'Items come first. Account and receipt are one optional step, and tax free is asked before paying, with help on screen.' },
  { count: 6, title: 'Too much on screen at once.', heuristic: 'Minimalist design',
    examples: [
      ['Privacy', 'Privacy copy took over the screen and hid the task.'],
      ['Create account', 'The keyboard filled most of the form.'],
      ['Bags', 'Tapping a bag opened a large photo instead of choosing it.'],
    ],
    fix: 'Each screen holds one task. Bags are added with a stepper in place, with no detour through a photo.' },
] as const;

export function AltHeuristicBox() {
  const max = Math.max(...heuristics.map(h => h.count));
  const [open, setOpen] = useState<number | null>(0);
  return <div className="hr-rank" data-reveal>
    <ol className="hr-rank__list">
      {heuristics.map((h, i) => {
        const top = topProblems.find(p => p.heuristic === h.name);
        const bar = <>
          <span className="hr-rank__name">{h.name}</span>
          <span className="hr-rank__bar" aria-hidden="true"><i style={{ width: `${(h.count / max) * 100}%` }}/></span>
          <strong className="hr-rank__count">{h.count}</strong>
        </>;
        if (!top) return <li key={h.name} className="hr-rank__row">
          <div className="hr-rank__line">{bar}<span className="hr-rank__toggle" aria-hidden="true"/></div>
          <p className="hr-rank__example">{h.example}.</p>
        </li>;
        const isOpen = open === i;
        return <li key={h.name} className={`hr-rank__row is-top${isOpen ? ' is-open' : ''}`}>
          <button type="button" className="hr-rank__line" aria-expanded={isOpen} aria-controls={`hr-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
            {bar}<ChevronDown className="hr-rank__toggle" aria-hidden="true"/>
          </button>
          <p className="hr-rank__example">{top.title}</p>
          <div id={`hr-${i}`} className="hr-rank__detail" hidden={!isOpen}>
            <div><h4>Where it happened.</h4><DetailList items={top.examples.map(([a, b]) => [a, b])}/></div>
            <div><h4>In the redesign.</h4><p>{top.fix}</p></div>
          </div>
        </li>;
      })}
    </ol>
  </div>;
}

/* ───────────── Upgrade grid (Apple: "Worth the upgrade?") ─────────────
   A large panel with a version picker; each card is a short label above a crop of that screen. */
export function AltAccountCompare() {
  const [side, setSide] = useState<'original' | 'redesign'>('redesign');
  const redesign = side === 'redesign';
  return <div className="container">
    <div className="alt-upgrade">
      <div className="alt-upgrade__head">
        <h3>Same choices.<br/>Clearer order.</h3>
        <div className="alt-upgrade__picker">
          <label htmlFor="alt-account-side">Show the screens from</label>
          <span className="alt-select alt-select--light">
            <select id="alt-account-side" value={side} onChange={event => setSide(event.target.value as typeof side)}>
              <option value="redesign">The redesign</option>
              <option value="original">The original kiosk</option>
            </select>
            <ChevronDown aria-hidden="true" strokeWidth={2}/>
          </span>
        </div>
      </div>
      <p className="alt-upgrade__lede">{redesign ? 'Two screens, four changes.' : 'Two screens, four places where shoppers stopped.'}</p>
      <ul className="alt-upgrade__grid" aria-live="polite">
        {(['choice', 'receipt'] as const).map(screen => <li key={screen} className="alt-upgrade__card">
          <p className="alt-kind" data-kind={redesign ? 'fix' : 'issue'}>{screen === 'choice' ? 'Account choice' : 'Receipt'}</p>
          <ul className="alt-upgrade__points">
            {points.filter(point => point.screen === screen).map(point => <li key={point.fix}>
              <h4>{redesign ? point.fix : point.issue}</h4>
              <p>{redesign ? point.fixCopy : point.issueCopy}</p>
            </li>)}
          </ul>
          <div className="alt-upgrade__shot"><Shot side={side} screen={screen}/></div>
        </li>)}
      </ul>
    </div>
  </div>;
}
