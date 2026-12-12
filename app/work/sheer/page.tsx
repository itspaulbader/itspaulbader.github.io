import { Activity, Boxes, Compass, GitBranch, Handshake, HelpCircle, Layers, MessagesSquare, Repeat, Route, Scissors, Sparkles, UserRound, Users } from 'lucide-react';
import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';
import { Highlights } from '@/components/site/highlights';
import { Chapter, ChapterStep } from '@/components/site/chapter';
import { CaseTimeline, CompareColumns, IconCards, Questions } from '@/components/site/product-sections';
import { FragmentedModel, ScreenSlot, UnifiedModel } from '@/components/sheer/onboarding-visuals';

// The Sheer case: two iterations of onboarding (2.0 in Q1, 3.0 in Q3 2026) and the creator-identity
// question that connected them. Screens and PostHog figures are still to come from Paul: the ScreenSlot
// frames mark where they go. Do not add metrics that Paul has not supplied.
export const metadata = {
  title: 'Sheer — Getting started with Sheer · Paul Bader',
  description: 'How two iterations of onboarding led us to rethink the way creators are represented across the platform.',
};

export default function SheerCase() {
  return <CaseLayout id="sheer" className="case--chapters">
    <CaseHero tone="dark" company="Sheer" logo="/images/sheer-icon.jpeg" titleWidth={10}
      title="Getting started with Sheer."
      deck="How two iterations of onboarding led us to rethink the way creators are represented across the platform."
      image={{ src: '/images/sheer-red-couch.webp', width: 2200, height: 1401, alt: 'Sheer on a laptop resting on a sculptural red couch' }}
      style={{ '--hero-focus': '70% center', '--hero-focus-mobile': '72% center' } as React.CSSProperties}/>

    <div className="container">
      <dl className="case-facts">
        <div><dt>Role</dt><dd>Product designer, hired as UI designer</dd></div>
        <div><dt>Timeline</dt><dd>2026, two iterations</dd></div>
        <div><dt>Team</dt><dd>Solo designer with the CTO, founders and developers</dd></div>
        <div><dt>Tools</dt><dd>Figma, PostHog, Linear, AI-assisted prototyping</dd></div>
      </dl>
    </div>

    <Highlights items={[
      { title: 'One of my first assignments. Then a turning point.', image: '/images/highlights/editorial-sheer-0.webp', alt: 'Laptop showing Sheer beside headphones on a red surface', place: 'top-left', focus: '50% 0%', copyWidth: '50%' },
      { title: 'Ship onboarding now. Keep exploring identity.', image: '/images/highlights/editorial-sheer-3.webp', alt: 'Laptop with Sheer open on a red couch', place: 'top-left', focus: '50% 0%', copyWidth: '38%' },
    ]}/>

    <Chapter id="structure" eyebrow="Case structure."
      title="One flow, two iterations."
      intro={<><strong>Sheer helps brands, agencies and creators work together using first-party social data.</strong> Onboarding is where each of them first meets it, and I redesigned it twice in my first year.</>}>
      <div className="container"><CaseTimeline label="Project phases" items={[
        { phase: 'Onboarding 2.0', time: 'Q1', title: 'Fresh eyes.', text: 'Improving the flow inside the existing product.' },
        { phase: 'Customers', title: 'One creator, many profiles.', text: 'Conversations confirmed an early question.' },
        { phase: 'Entity System', title: 'A unified identity.', text: 'Exploring one creator across channels.' },
        { phase: 'Scope', title: 'Split the two.', text: 'Decided with the CTO to ship sooner.' },
        { phase: 'Onboarding 3.0', time: 'Q3', title: 'Shipped and measured.', text: 'Followed in PostHog after release.' },
      ]}/></div>
    </Chapter>

    <Chapter id="first" tone="band" eyebrow="Onboarding 2.0 · Q1 2026."
      title="Starting with fresh eyes."
      intro={<><strong>I joined Sheer in January without knowing the product well.</strong> For the experience built for new users, that turned out to be useful: I ran into the same questions users would later raise.</>}>
      <div className="container"><IconCards columns={4} label="Questions I had as a new user" items={[
        { icon: <Compass/>, name: 'How it works', lede: 'What does the platform do, and in what order?' },
        { icon: <Users/>, name: 'Who it’s for', lede: 'How are the different user types represented?' },
        { icon: <Layers/>, name: 'Why apart', lede: 'Why are some accounts and profiles treated separately?' },
        { icon: <HelpCircle/>, name: 'How much', lede: 'What does someone need to understand before starting?' },
      ]}/></div>

      <ChapterStep id="existing" title="Working within the existing product."
        intro={<p className="chapter__step-intro">The first iteration kept the product’s structure and removed friction from the journey. It was also where I set up how I work with Sheer’s developers as the only designer.</p>}>
        <div className="container sh-pair">
          <ScreenSlot label="Original onboarding" note="Screen to come"/>
          <ScreenSlot label="Onboarding 2.0" note="Screen to come"/>
        </div>
      </ChapterStep>
    </Chapter>

    <Chapter id="revealed" eyebrow="What 2.0 revealed."
      title="One creator, several profiles."
      intro={<><strong>Connect another social channel, and the same person appeared again.</strong> At first I thought my confusion came from not knowing the product yet. Customer conversations later showed users had the same difficulty.</>}>
      <div className="container"><FragmentedModel/></div>
    </Chapter>

    <Chapter id="identity" tone="band" eyebrow="Onboarding 3.0 · Q3 2026."
      title="Introduce creators the way they see themselves."
      intro={<><strong>Months later I came back to onboarding knowing far more</strong> about the product, its users and its technical limits. The structure made sense technically, but not to the creators it described.</>}>
      <div className="container">
        <blockquote className="sh-hmw"><p>How might we introduce users to Sheer in a way that reflects how they understand themselves and their work?</p></blockquote>
        <UnifiedModel/>
      </div>

      <ChapterStep id="entity" title="Exploring the Entity System."
        intro={<p className="chapter__step-intro">Alongside onboarding, I explored how Sheer could represent one creator across channels, and brought parts of that model into the new flow. Decisions made at sign-up would shape the rest of the product.</p>}>
        <div className="container"><IconCards columns={3} label="Areas explored" items={[
          { icon: <UserRound/>, name: 'One identity', lede: 'A shared creator identity.' },
          { icon: <GitBranch/>, name: 'Many channels', lede: 'Several connected social profiles.' },
          { icon: <Boxes/>, name: 'Same platform, twice', lede: 'More than one account on one platform.' },
          { icon: <Route/>, name: 'Relationships', lede: 'Between users, profiles and workspaces.' },
          { icon: <Repeat/>, name: 'Switching', lede: 'Moving between contexts.' },
          { icon: <Sparkles/>, name: 'First contact', lede: 'How onboarding introduces all of this.' },
        ]}/></div>
      </ChapterStep>
    </Chapter>

    <Chapter id="tradeoff" tone="dark" eyebrow="The trade-off."
      title="Ship onboarding. Keep exploring identity."
      intro={<><strong>Together, onboarding and the Entity System grew complex</strong> and depended on product and engineering decisions that weren’t made yet. With the CTO, I separated the two so the better onboarding could ship sooner.</>}>
      <div className="container"><CompareColumns label="Explored and shipped" items={[
        { mark: <Sparkles aria-hidden="true"/>, name: 'Explored', tag: 'Onboarding + Entity System', rows: [
          { label: 'Identity', text: 'One creator, channels inside it.' },
          { label: 'Dependencies', text: 'Broad product and engineering changes.' },
          { label: 'Open decisions', text: 'Many still unresolved.' },
          { label: 'Served', text: 'The long-term product direction.' },
        ] },
        { mark: <Scissors aria-hidden="true"/>, name: 'Shipped', tag: 'Onboarding 3.0', rows: [
          { label: 'Identity', text: 'The existing model, unchanged.' },
          { label: 'Dependencies', text: 'Reduced to onboarding itself.' },
          { label: 'Open decisions', text: 'Few, so it could be built now.' },
          { label: 'Served', text: 'Earlier delivery for new users.' },
        ] },
      ]}/>
        <p className="sh-note">Parts of the exploration are now being reused as the Entity System moves into implementation, though the model has changed a lot since.</p>
      </div>
    </Chapter>

    <Chapter id="flow" eyebrow="The final experience."
      title="Onboarding 3.0."
      intro={<><strong>The new flow, step by step,</strong> with the problem behind each decision.</>}>
      <div className="container"><ScreenSlot wide label="Onboarding 3.0 walkthrough" note="Screens and interactive prototype to come"/></div>
    </Chapter>

    <Chapter id="collaboration" tone="band" eyebrow="Collaboration."
      title="Designed with engineering, not handed over."
      intro={<><strong>As the only designer, I worked directly with the CTO and developers</strong> from first options to the released flow. In my annual review, the CTO named onboarding one of the year’s highlights, for the design and for how we worked together.</>}>
      <div className="container"><IconCards columns={3} label="How we worked" items={[
        { icon: <GitBranch/>, name: 'Alternatives', lede: 'Exploring more than one solution.' },
        { icon: <MessagesSquare/>, name: 'Constraints', lede: 'Discussing what the code allowed.' },
        { icon: <HelpCircle/>, name: 'Assumptions', lede: 'Challenging the product model.' },
        { icon: <Scissors/>, name: 'Scope', lede: 'Adjusting what went into the release.' },
        { icon: <Handshake/>, name: 'Handoff', lede: 'Preparing designs for implementation.' },
        { icon: <Activity/>, name: 'Review', lede: 'Checking the built experience.' },
      ]}/></div>
    </Chapter>

    <Chapter id="impact" tone="dark" eyebrow="After release."
      title="Watching how people really got started."
      intro={<><strong>For days and weeks after release, I followed the flow in PostHog,</strong> looked for remaining friction and shared what I found with the CTO. Onboarding performed substantially better. One problem remained: some users chose the wrong account type.</>}>
      <div className="container"><Questions title="What I would try next" items={[
        { q: 'Could account-type selection be simpler?' },
        { q: 'Would clearer explanations help people choose?' },
        { q: 'Would a contextual confirmation catch the wrong choice?' },
        { q: 'Do users need to make this decision themselves at all?' },
      ]}/></div>
    </Chapter>

    <Chapter id="reflection" eyebrow="Reflection."
      title="What I learned."
      intro={<><strong>Onboarding changed how I work as a product designer.</strong></>}>
      <div className="container"><IconCards columns={4} label="Lessons" items={[
        { icon: <Compass/>, name: 'Fresh eyes have value', lede: 'Questions I hesitated to ask as a newcomer were later echoed by customers.' },
        { icon: <Scissors/>, name: 'Scope is design work', lede: 'A contained flow can depend on much larger product decisions.' },
        { icon: <Activity/>, name: 'Design continues after release', lede: 'Next: turn what I see in the data into prioritised recommendations, every time.' },
        { icon: <Handshake/>, name: 'Collaboration improves the product', lede: 'I now discuss constraints, scope and implementation with more confidence.' },
      ]}/></div>
    </Chapter>
  </CaseLayout>;
}
