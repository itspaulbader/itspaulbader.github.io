import { ArrowRight } from 'lucide-react';
import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';
import { Highlights } from '@/components/site/highlights';
import { CtaBand } from '@/components/site/cta-band';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ReceiptProblem } from '@/components/bershka/receipt-problem';
import { BershkaJourney } from '@/components/bershka/bershka-journey';
import { BershkaSummary } from '@/components/bershka/bershka-summary';

// Previous main case study, kept as a backup after the Apple-style layout replaced it. Not linked anywhere.
export const metadata = {
  title: 'Bershka — Rethinking self-checkout (previous version) · Paul Bader',
  description: 'An independent redesign of the Bershka self-checkout, from in-store observations and 17 reconstructed states to an eight-state proposal.',
  openGraph: { images: [{ url: '/images/bershka-checkout-cover.webp', width: 1672, height: 941 }] },
  robots: { index: false, follow: false },
};

const PROTOTYPE = '/prototypes/bershka/index.html?annotations=1&interactive=1&screen=start&view=after';

export default function BershkaCase() {
  return <CaseLayout id="bershka" className="editorial-case ec-bershka">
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

    <ReceiptProblem title="Shoppers needed help with more than payment."
      paragraphs={['During three months working at Bershka, I saw customers hesitate at account choices, backtrack through checkout and miss instructions after payment. I used those observations and reference photos to reconstruct the flow and explore a different sequence.']}/>

    <BershkaJourney/>
    <BershkaSummary/>

    <CtaBand id="outcome" title="Testing the redesign in store."
      image={{ src: '/images/bershka-manchester.webp', alt: 'Interior of the Bershka Manchester store, with concrete ceilings, pale wood and clothing displays' }}
      body="The prototype shows the proposed flow. Testing with shoppers and working hardware would establish whether it reduces confusion and requests for help."
      action={<a className="btn btn--light" href={PROTOTYPE} target="_blank" rel="noreferrer">Explore the full prototype<ArrowRight aria-hidden="true"/></a>}
      panel={<>
        <h3>What I would test next.</h3>
        <Accordion type="single" collapsible className="accordion">
          <AccordionItem value="purchase" className="accordion-item">
            <AccordionTrigger className="accordion-trigger">Can customers complete the purchase without help or unexpected detours?</AccordionTrigger>
            <AccordionContent className="accordion-body">Compare both flows with first-time shoppers. Track hesitation, backtracking and requests for help; check whether guest and receipt choices are understood. The redesign is not yet validated.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="ready" className="accordion-item">
            <AccordionTrigger className="accordion-trigger">Do they know when the clothes are ready to take?</AccordionTrigger>
            <AccordionContent className="accordion-body">Use a working scanner and realistic tag delay. Compare when shoppers think they can leave with the actual ready state, and record premature exits.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </>}/>
  </CaseLayout>;
}
