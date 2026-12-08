'use client';

import { useState } from 'react';
import { ListOrdered, Megaphone, Printer, UserRound, type LucideIcon } from 'lucide-react';
import { SegmentedToggle } from '@/components/segmented-toggle';
import { BeforeAfterToggle } from '@/components/before-after-toggle';

/* Three layouts for the account and receipt chapter, built from the same four points and four screens. */

export type Screen = 'choice' | 'receipt';
export type Point = { icon: LucideIcon; screen: Screen; issue: string; issueCopy: string; fix: string; fixCopy: string };

export const points: Point[] = [
  { icon: ListOrdered, screen: 'choice', issue: 'Equal visual weight', issueCopy: 'Identify, create an account and continue without one look equally demanding, despite asking very different things.',
    fix: 'Different choices look different', fixCopy: 'Member, join and guest each get their own label and look, with the purchase still shown above them.' },
  { icon: Megaphone, screen: 'choice', issue: 'Repeated promotion', issueCopy: 'A MMBRS banner repeats benefits already shown in the create-account option.',
    fix: 'One offer, in its place', fixCopy: 'The welcome offer sits inside the join option instead of a second banner.' },
  { icon: UserRound, screen: 'receipt', issue: '“No account” still asks who you are', issueCopy: 'Choosing to continue without an account immediately asks for a phone number or email.',
    fix: 'Guest is named plainly', fixCopy: '“Continue as guest” says outright that no account is created.' },
  { icon: Printer, screen: 'receipt', issue: 'Print is buried', issueCopy: 'The printed receipt, the one option that needs no personal data, looks like footer text beside Continue.',
    fix: 'Print is a real option', fixCopy: 'Phone, email and print are three equal choices with none preselected. Print needs no phone number or email.' },
];

const images: Record<'original' | 'redesign', Record<Screen, { src: string; alt: string }>> = {
  original: {
    choice: { src: '/images/bershka-account/original-choice.webp', alt: 'Original kiosk: Identify, Create your account and Continue without account in three equal boxes above a red MMBRS banner' },
    receipt: { src: '/images/bershka-account/original-receipt.webp', alt: 'Original kiosk: a phone number keypad, with Print receipt as small underlined text beside Continue' },
  },
  redesign: {
    choice: { src: '/images/bershka-account/redesign-choice.webp', alt: 'Redesigned kiosk: Identify account, Join MMBRS and Continue as guest as three distinct cards under the purchase total' },
    receipt: { src: '/images/bershka-account/redesign-receipt.webp', alt: 'Redesigned kiosk: Phone, Email and Print as three equal receipt cards' },
  },
};

export function Shot({ side, screen, className = '' }: { side: 'original' | 'redesign'; screen: Screen; className?: string }) {
  const image = images[side][screen];
  // eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-sized webp captures.
  return <img className={`ao-shot ${className}`} src={image.src} alt={image.alt} width={1360} height={844} loading="lazy"/>;
}

/** 1 · Side by side: both screens at once, then each issue next to its fix. */
export function AccountSideBySide() {
  const [screen, setScreen] = useState<Screen>('choice');
  return <div className="container ao-side">
    <div className="ao-side__switch">
      <SegmentedToggle value={screen} onChange={setScreen} label="Which screen"
        options={[{ value: 'choice', label: 'Account' }, { value: 'receipt', label: 'Receipt' }] as const}/>
    </div>
    <div className="ao-side__pair">
      <figure><Shot side="original" screen={screen}/><figcaption>Original</figcaption></figure>
      <figure><Shot side="redesign" screen={screen}/><figcaption>Redesign</figcaption></figure>
    </div>
    <ol className="ao-side__list">
      {points.map(point => <li key={point.fix} data-screen={point.screen} data-current={point.screen === screen}>
        <div><p className="ao-kind" data-kind="issue">Issue</p><h4>{point.issue}</h4><p>{point.issueCopy}</p></div>
        <div><p className="ao-kind" data-kind="fix">Fix</p><h4>{point.fix}</h4><p>{point.fixCopy}</p></div>
      </li>)}
    </ol>
  </div>;
}

/** 2 · Cards: a swipeable row, one card per fix, each with its own Before / After switch. */
export function AccountCards() {
  return <ul className="ao-cards" aria-label="Account and receipt changes">
    {points.map((point, index) => <AccountCard key={point.fix} point={point} index={index}/>)}
  </ul>;
}

function AccountCard({ point, index }: { point: Point; index: number }) {
  const [view, setView] = useState<'before' | 'after'>('after');
  const before = view === 'before';
  return <li className="ao-card">
    <p className="ao-card__eyebrow">{String(index + 1).padStart(2, '0')} · {point.screen === 'choice' ? 'Account choice' : 'Receipt'}</p>
    <h4>{before ? point.issue : point.fix}</h4>
    <p className="ao-card__copy">{before ? point.issueCopy : point.fixCopy}</p>
    <div className="ao-card__shot"><Shot side={before ? 'original' : 'redesign'} screen={point.screen}/></div>
    <div className="ao-card__switch"><BeforeAfterToggle value={view} onChange={setView} label={`Compare: ${point.fix}`}/></div>
  </li>;
}

/** 3 · Panel: a list of fixes on the left, the redesigned screen large on the right with the original tucked in front. */
export function AccountPanel() {
  const [active, setActive] = useState(0);
  const point = points[active];
  return <div className="container">
    <div className="ao-panel">
      <ul className="ao-panel__list">
        {points.map((item, index) => {
          const Icon = item.icon;
          const open = index === active;
          return <li key={item.fix} data-open={open}>
            <button type="button" aria-expanded={open} aria-controls={`ao-panel-${index}`} onClick={() => setActive(index)}>
              <Icon aria-hidden="true" strokeWidth={1.7}/><span>{item.fix}</span>
            </button>
            <div id={`ao-panel-${index}`} className="ao-panel__body" hidden={!open}>
              <p>{item.fixCopy}</p>
              <p className="ao-panel__was"><span>Before</span>{item.issueCopy}</p>
            </div>
          </li>;
        })}
      </ul>
      <div className="ao-panel__stage" aria-live="polite">
        <Shot side="redesign" screen={point.screen} className="ao-panel__main"/>
        <figure className="ao-panel__before"><Shot side="original" screen={point.screen}/><figcaption>Before</figcaption></figure>
      </div>
    </div>
  </div>;
}
