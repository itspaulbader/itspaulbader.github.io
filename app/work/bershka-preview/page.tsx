import { ArrowRight } from 'lucide-react';
import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';
import { Highlights } from '@/components/site/highlights';
import { Chapter, ChapterStep } from '@/components/site/chapter';
import { BershkaFlowMap } from '@/components/bershka/bershka-flow-map';
import { ResearchNote } from '@/components/bershka/bershka-journey';
import { BershkaChapters, KioskCompare, AccountCompare } from '@/components/bershka/bershka-chapters';
import { BershkaIssueRail } from '@/components/bershka/bershka-issue-rail';
import { FeatureGrid, type Feature } from '@/components/site/feature-grid';

// Preview of the chapter-based layout. Not linked anywhere and kept out of search until it replaces /work/bershka.
export const metadata = {
  title: 'Bershka — Rethinking self-checkout (preview) · Paul Bader',
  description: 'An independent redesign of the Bershka self-checkout.',
  robots: { index: false, follow: false },
};

const screen = (file: string) => `/images/bershka-summary/${file}.webp`;
const changes: Feature[] = [
  { kind: 'image', title: 'Start at the tray.', image: screen('tray'), alt: 'Redesigned start screen: Place all items in the tray', width: 1600, height: 938 },
  { kind: 'image', title: 'Review items first.', image: screen('review'), alt: 'Redesigned review screen listing the detected items before any account choice', width: 1600, height: 938 },
  { kind: 'image', title: 'Add a bag in place.', image: screen('bag'), alt: 'Redesigned bag screen with a quantity control on each bag', width: 1600, height: 938 },
  { kind: 'image', title: 'Tax-free help on demand.', image: screen('tax-free'), alt: 'Redesigned tax-free screen offering to request a colleague', width: 1600, height: 938, focus: '0% 30%' },
  { kind: 'image', title: 'Take your items.', image: screen('collect'), alt: 'Redesigned final screen: Take your items, all alarms removed', width: 1600, height: 938 },
  { kind: 'image', title: 'Get a paper receipt.', image: screen('receipt'), alt: 'Redesigned thank-you screen confirming the receipt was printed', width: 1600, height: 938 },
  { kind: 'stat', before: 'Built on', value: '3 months', after: 'working on the shop floor' },
  { kind: 'stat', before: 'From', value: '17 → 8', after: 'checkout states' },
];

const PROTOTYPE = '/prototypes/bershka/index.html?annotations=1&interactive=1&screen=start&view=after';

export default function BershkaPreview() {
  return <CaseLayout id="bershka" className="editorial-case ec-bershka case--chapters">
    <CaseHero tone="light" company="Bershka" logo="/images/bershka-icon.jpg" titleWidth={10}
      title="Rethinking self‑checkout at Bershka."
      deck="An independent redesign of item review, account choices and the steps after payment."
      image={{ src: '/images/bershka-checkout-cover.webp', mobile: '/images/bershka-checkout-cover-mobile.webp', width: 1672, height: 941,
        alt: 'A shopper reaches across an oak counter to review items on the Bershka checkout screen.' }}/>

    <Highlights items={[
      { title: 'Working in store showed me where shoppers needed help.', tone: 'dark', image: '/images/paul-bershka-checkout.jpeg', alt: 'Paul beside the Bershka self-checkout he worked with in store', focusMobile: '54% 40%' },
      { title: 'Check your items first. Then choose how to check out.', image: '/images/highlights/bershka-garment-scan.webp', alt: 'Hands placing folded clothes into the recessed scanning basket of the checkout', focusMobile: '62% 58%' },
      { title: 'Small frictions added up throughout checkout.', tone: 'dark', image: '/images/highlights/bershka-bag-counter-v2.webp', alt: 'Original bag selection screen on a wooden store counter beside a Bershka paper bag', focusMobile: '55% center' },
      { title: 'Getting a receipt shouldn’t mean creating an account.', image: '/images/highlights/bershka-receipts-v2.webp', alt: 'Overlapping printed Bershka receipts with a curling strip of thermal paper' },
    ]}/>

    <BershkaChapters>
      <Chapter id="research" tone="band" eyebrow="The problem"
        title="Shoppers needed help with more than payment."
        intro={<><strong>During three months working at Bershka,</strong> I saw customers hesitate at account choices, backtrack through checkout and miss instructions after payment. I reconstructed the checkout from reference photos and mapped it against what I saw on the shop floor.</>}
        action={<ResearchNote/>}>
        <div className="container"><div className="chapter__panel"><BershkaFlowMap bare/></div></div>
      </Chapter>

      <Chapter id="journey-begin" eyebrow="Starting checkout"
        title="Account choices interrupted the purchase."
        intro={<><strong>The original asked shoppers to sign in, join or continue as a guest before they could see what had been scanned.</strong> The redesign shows the clothes first.</>}>
        <KioskCompare chapter="begin"/>
        <ChapterStep id="journey-choose" title="Account and receipt choices, together.">
          <AccountCompare/>
        </ChapterStep>
      </Chapter>

      <Chapter id="design-details" tone="band" eyebrow="Along the way"
        title="More interactions that added friction."
        intro={<><strong>Four smaller moments,</strong> each played back in the original and then the redesign.</>}>
        <BershkaIssueRail bare/>
      </Chapter>

      <Chapter id="journey-finish" eyebrow="After payment"
        title="Guide shoppers beyond payment."
        intro={<><strong>Paying wasn’t the end.</strong> Receipts printed, a VAT question arrived late and security tags were still being removed. The redesign explains each remaining step.</>}>
        <KioskCompare chapter="finish"/>
      </Chapter>

      <Chapter id="changes" tone="band" eyebrow="In summary"
        title="What changed in the checkout."
        intro={<><strong>Six changes,</strong> from the first moment at the tray to leaving with the clothes.</>}>
        <div className="container"><FeatureGrid items={changes} label="What changed in the checkout"/></div>
      </Chapter>

      <Chapter id="outcome" tone="dark" eyebrow="What’s next"
        title="Testing the redesign in store."
        intro={<><strong>The prototype shows the proposed flow.</strong> Testing with shoppers and working hardware would establish whether it reduces confusion and requests for help.</>}
        action={<a className="btn btn--light" href={PROTOTYPE} target="_blank" rel="noreferrer">Explore the full prototype<ArrowRight aria-hidden="true"/></a>}>
        <div className="container chapter__tiles">
          <article className="chapter__tile">
            <h3>Can customers complete the purchase without help or unexpected detours?</h3>
            <p>Compare both flows with first-time shoppers. Track hesitation, backtracking and requests for help; check whether guest and receipt choices are understood. The redesign is not yet validated.</p>
          </article>
          <article className="chapter__tile">
            <h3>Do they know when the clothes are ready to take?</h3>
            <p>Use a working scanner and realistic tag delay. Compare when shoppers think they can leave with the actual ready state, and record premature exits.</p>
          </article>
        </div>
      </Chapter>
    </BershkaChapters>
  </CaseLayout>;
}
