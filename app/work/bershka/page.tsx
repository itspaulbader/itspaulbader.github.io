import { ArrowRight } from 'lucide-react';
import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';
import { KioskSystem } from '@/components/bershka/bershka-research';
import { BershkaMotion } from '@/components/bershka/bershka-motion';
import { Highlights } from '@/components/site/highlights';
import { Chapter, ChapterStep } from '@/components/site/chapter';
import { BershkaFlowMap } from '@/components/bershka/bershka-flow-map';
import { ResearchNote } from '@/components/bershka/bershka-journey';
import { BershkaChapters, KioskShowcase, KioskStory } from '@/components/bershka/bershka-chapters';
import { BershkaIssueRail } from '@/components/bershka/bershka-issue-rail';
import { AltShopperCards, AltHeuristicBox, AltAccountCompare, AltCardCarousel, AltQuestions } from '@/components/bershka/bershka-alt';
import { CaseTimeline } from '@/components/site/product-sections';
import { type Feature } from '@/components/site/feature-grid';
import { TrayVisual, ReviewVisual, BagVisual, TaxFreeVisual, AlarmVisual, ReceiptVisual } from '@/components/bershka/bershka-change-visuals';

// The Bershka case study. Each chapter borrows one section layout from Apple's product pages (components/site/product-sections.tsx).
export const metadata = {
  title: 'Bershka — Rethinking self-checkout · Paul Bader',
  description: 'An independent redesign of the Bershka self-checkout, from in-store observations and 17 reconstructed states to an eight-state proposal.',
  openGraph: { images: [{ url: '/images/bershka-checkout-cover.webp', width: 1672, height: 941 }] },
};

const changes: Feature[] = [
  { kind: 'visual', title: 'Start at the tray.', text: 'One clear first step replaces the red standby screen.', visual: <TrayVisual/> },
  { kind: 'visual', title: 'Review items first.', text: 'See what was scanned before any account choice.', visual: <ReviewVisual/> },
  { kind: 'visual', title: 'Add a bag in place.', text: 'A stepper on each bag, with no detour through a photo.', visual: <BagVisual/> },
  { kind: 'visual', title: 'Tax-free help on demand.', text: 'Ask from review or payment, not after you’ve paid.', visual: <TaxFreeVisual/> },
  { kind: 'visual', title: 'Take your items.', text: 'Alarm removal, item by item, before you leave.', visual: <AlarmVisual/> },
  { kind: 'visual', title: 'Get a paper receipt.', text: 'No account needed to take a receipt home.', visual: <ReceiptVisual/> },
];

const PROTOTYPE = '/prototypes/bershka/index.html?annotations=1&interactive=1&screen=start&view=after';

export default function BershkaCase() {
  return <CaseLayout id="bershka" className="editorial-case ec-bershka case--chapters case--alt">
    <CaseHero tone="light" company="Bershka" logo="/images/bershka-icon.jpg" titleWidth={10}
      title="Rethinking self‑checkout at Bershka."
      deck="An independent redesign of item review, account choices and the steps after payment."
      image={{ src: '/images/bershka-checkout-cover.webp', mobile: '/images/bershka-checkout-cover-mobile.webp', width: 1672, height: 941,
        alt: 'A shopper reaches across an oak counter to review items on the Bershka checkout screen.' }}/>

    <div className="container">
      <dl className="case-facts">
        <div><dt>Role</dt><dd>Independent redesign: UX, UI and prototype</dd></div>
        <div><dt>Context</dt><dd>3 months working in a Bershka store</dd></div>
        <div><dt>Scope</dt><dd>Self-checkout kiosk, from tray to exit</dd></div>
        <div><dt>Research</dt><dd>In-store observation, flow mapping, heuristic review</dd></div>
      </dl>
    </div>

    <Highlights items={[
      { title: 'Working in store showed me where shoppers needed help.', image: '/images/paul-bershka-checkout.jpeg', alt: 'Paul beside the Bershka self-checkout he worked with in store', focusMobile: '54% 40%' , place: 'bottom-left', copyWidth: '52%', focus: '50% 45%', copyWidthMobile: '72%', placeMobile: 'bottom-left', zoomMobile: '1.3' },
      { title: 'Check your items first. Then choose how to check out.', image: '/images/highlights/bershka-garment-scan.webp', alt: 'Hands placing folded clothes into the recessed scanning basket of the checkout' , place: 'top-left', focus: '50% 0%', copyWidth: '50%', focusMobile: '0% 50%' },
      { title: 'Small frictions added up throughout checkout.', image: '/images/highlights/bershka-bag-counter-v2.webp', alt: 'Original bag selection screen on a wooden store counter beside a Bershka paper bag', focusMobile: '55% center' , place: 'top-center', copyWidth: '70%', focus: '50% 0%' },
      { title: 'Getting a receipt shouldn’t mean creating an account.', image: '/images/highlights/bershka-receipts-v2.webp', alt: 'Overlapping printed Bershka receipts with a curling strip of thermal paper' , place: 'top-left', focus: '50% 0%', copyWidth: '50%' },
    ]}/>

    <BershkaChapters>
      <Chapter id="structure" eyebrow="Case structure."
        title="From the shop floor to a prototype."
        intro={<><strong>An independent redesign in five phases.</strong> Each one handed the next something to build on.</>}>
        <div className="container"><CaseTimeline label="Project phases" items={[
          { phase: 'Observation', title: 'Three months in store.', text: 'Working at Bershka, beside the self-checkout.' },
          { phase: 'Reconstruction', title: '17 states rebuilt.', text: 'The original checkout, from reference photos.' },
          { phase: 'Review', title: '48 issues found.', text: 'Every screen against ten usability heuristics.' },
          { phase: 'Redesign', title: 'Eight states.', text: 'Clothes first, then account and receipt.' },
          { phase: 'Prototype', title: 'Tray to exit.', text: 'A clickable kiosk, ready to test with shoppers.' },
        ]}/></div>
      </Chapter>

      <Chapter id="research" tone="band" eyebrow="The problem."
        title="Shoppers needed help with more than payment."
        intro={<><strong>During three months working at Bershka,</strong> I saw customers hesitate at account choices, backtrack through checkout and miss instructions after payment. I reconstructed the checkout from reference photos, mapped it against what I saw on the shop floor and reviewed every screen against usability heuristics.</>}
        action={<ResearchNote/>}>
        <div className="container"><div className="chapter__panel"><BershkaFlowMap bare/></div></div>
        <ChapterStep id="shoppers" title="One screen, four kinds of user."
          intro={<p className="chapter__step-intro">A self-checkout serves everyone who walks in, and the staff who step in when it can’t. From the shop floor, four groups stood out, each with a different need.</p>}>
          <div className="container bk-shoppers"><AltShopperCards/></div>
        </ChapterStep>
        <ChapterStep id="heuristics" title="48 issues across 16 screens."
          intro={<p className="chapter__step-intro">I reviewed every screen of the original against Nielsen’s ten usability heuristics. Half of the problems fell into three groups.</p>}>
          <div className="container"><AltHeuristicBox/></div>
        </ChapterStep>
      </Chapter>

      <Chapter id="journey-begin" eyebrow="Starting checkout."
        title="Account choices interrupted the purchase."
        intro={<><strong>The original asked shoppers to sign in, join or continue as a guest before they could see what had been scanned.</strong> The redesign shows the clothes first.</>}>
        <KioskStory chapter="begin"/>
      </Chapter>

      <Chapter id="account-choices" tone="band" eyebrow="Account and receipt."
        title="Choose only what you need."
        intro={<><strong>Once the clothes are reviewed,</strong> shoppers choose how to check out and how to get their receipt, without being asked for details they don’t need.</>}>
        <AltAccountCompare/>
      </Chapter>

      <Chapter id="design-details" eyebrow="Along the way."
        title="More interactions that added friction."
        intro={<><strong>Four smaller moments,</strong> each played back in the original and then the redesign.</>}>
        <BershkaIssueRail bare/>
      </Chapter>

      <Chapter id="journey-finish" tone="band" center eyebrow="After payment."
        title="Guide shoppers beyond payment."
        intro={<><strong>Paying wasn’t the end.</strong> Receipts printed, a VAT question arrived late and security tags were still being removed. The redesign explains each remaining step.</>}>
        <KioskShowcase chapter="finish"/>
      </Chapter>

      <Chapter id="kiosk-system" eyebrow="Kiosk system."
        title="One system across every screen."
        intro={<><strong>Bershka’s black and white, with its MMBRS blue only for “ready”.</strong> One type scale, one layout and touch targets that never drop below 48 pixels.</>}>
        <div className="container"><KioskSystem tiles/></div>
      </Chapter>

      <Chapter id="changes" tone="band" eyebrow="In summary."
        title="What changed in the checkout."
        intro={<><strong>Six changes,</strong> from the first moment at the tray to leaving with the clothes.</>}>
        <AltCardCarousel items={changes.flatMap(c => c.kind === 'visual' ? [c] : [])} label="What changed in the checkout"/>
      </Chapter>

      <Chapter id="outcome" tone="dark" photo="/images/bershka-manchester.webp" eyebrow="What’s next."
        title="Open questions."
        intro={<><strong>The prototype shows the proposed flow.</strong> Testing with shoppers and working hardware would establish whether it reduces confusion and requests for help.</>}
        action={<a className="btn btn--light" href={PROTOTYPE} target="_blank" rel="noreferrer">Explore the full prototype<ArrowRight aria-hidden="true"/></a>}>
        <div className="container"><AltQuestions items={[
          { q: 'Can customers complete the purchase without help or unexpected detours?',
            a: <p>Compare both flows with first-time shoppers. Track hesitation, backtracking and requests for help; check whether guest and receipt choices are understood. The redesign is not yet validated.</p> },
          { q: 'Do they know when the clothes are ready to take?',
            a: <p>Use a working scanner and realistic tag delay. Compare when shoppers think they can leave with the actual ready state, and record premature exits.</p> },
        ]}/></div>
      </Chapter>
    </BershkaChapters>
    <BershkaMotion/>
  </CaseLayout>;
}
