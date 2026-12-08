import { CaseLayout } from '@/components/site/case-layout';
import { Chapter } from '@/components/site/chapter';
import { AccountSideBySide, AccountCards, AccountPanel } from '@/components/bershka/bershka-account-options';

// Three candidate layouts for the Bershka account chapter, to compare before one goes into /work/bershka-preview.
export const metadata = {
  title: 'Bershka — account chapter options · Paul Bader',
  robots: { index: false, follow: false },
};

const intro = <><strong>Once the clothes are reviewed,</strong> shoppers choose how to check out and how to get their receipt, without being asked for details they don’t need.</>;

export default function AccountOptions() {
  return <CaseLayout id="bershka" className="editorial-case ec-bershka case--chapters ao-page">
    <div className="ao-intro container">
      <p className="chapter__eyebrow">Account chapter</p>
      <h1 className="chapter__title">Three layouts to choose from.</h1>
    </div>

    <p className="ao-label container">Option 1 · Side by side</p>
    <Chapter id="option-side" tone="band" eyebrow="Account and receipt." title="Account and receipt choices, together." intro={intro}>
      <AccountSideBySide/>
    </Chapter>

    <p className="ao-label container">Option 2 · Cards</p>
    <Chapter id="option-cards" eyebrow="Account and receipt." title="Account and receipt choices, together." intro={intro}>
      <AccountCards/>
    </Chapter>

    <p className="ao-label container">Option 3 · Panel</p>
    <Chapter id="option-panel" tone="band" eyebrow="Account and receipt." title="Account and receipt choices, together." intro={intro}>
      <AccountPanel/>
    </Chapter>
  </CaseLayout>;
}
