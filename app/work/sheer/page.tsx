import { ArrowUpRight } from 'lucide-react';
import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';
import { Highlights } from '@/components/site/highlights';
import { Section, SectionHead } from '@/components/site/section';
import { MediaImage } from '@/components/media-image';
import { ProfileExplorer } from '@/components/sheer/profile-explorer';

export const metadata = {
  title: 'Sheer — Designing the creator profile · Paul Bader',
  description: 'Ongoing product work as Sheer’s solo UX/UI designer: how teams find, assess and shortlist creators.',
};

const decisions = [
  { title: 'A more focused first visit.', copy: 'Make each onboarding step clear and connect it to what follows.' },
  { title: 'A useful creator overview.', copy: 'Keep Instagram and Add to list close to the creator summary.' },
  { title: 'A smaller surface with a clear job.', copy: 'Prioritise Creator Details in the extension and remove the separate Posts tab.' },
  { title: 'Information with clear meaning.', copy: 'Label demographic estimates and explain ambiguous terms such as creator interest.' },
];

export default function SheerCase() {
  return <CaseLayout id="sheer">
    <CaseHero tone="dark" company="Sheer" logo="/images/sheer-icon.jpeg" titleWidth={10}
      title="Designing the creator profile."
      deck="As Sheer’s solo UX/UI designer, I work on how teams discover creators, assess their fit and save them to a shortlist."
      image={{ src: '/images/sheer-red-couch.webp', width: 2200, height: 1401, alt: 'Sheer on a laptop resting on a sculptural red couch' }}
      style={{ '--hero-focus': '70% center', '--hero-focus-mobile': '72% center' } as React.CSSProperties}/>

    <div className="container">
      <dl className="case-facts">
        <div><dt>Role</dt><dd>Solo UX/UI designer</dd></div>
        <div><dt>Context</dt><dd>Ongoing product work, 2026</dd></div>
        <div><dt>Focus</dt><dd>Creator profile and browser extension</dd></div>
        <div><dt>Methods</dt><dd>User interviews, flows, prototyping</dd></div>
      </dl>
    </div>

    <Highlights items={[
      { title: 'User interviews connect onboarding to everyday tasks.', image: '/images/highlights/editorial-sheer-0.webp', alt: 'Laptop showing Sheer beside headphones on a red surface' , place: 'top-left', focus: '50% 0%', copyWidth: '50%' },
      { title: 'Creator details and next actions, together in one view.', image: '/images/highlights/editorial-sheer-1.webp', alt: 'Creator profile with Instagram and Add to list actions beside the summary' , place: 'top-center', focus: '50% 0%', copyWidth: '70%' },
      { title: 'A browser extension focused on the creator in front of you.', tone: 'dark', image: '/images/highlights/editorial-sheer-2.webp', alt: 'Browser extension showing Creator Details beside an Instagram profile' , place: 'bottom-left' },
      { title: 'A working profile prototype within an evolving product.', image: '/images/highlights/editorial-sheer-3.webp', alt: 'Laptop with the creator profile prototype on a red couch' , place: 'top-left', focus: '50% 0%', copyWidth: '38%' },
    ]}/>

    <Section id="overview" labelledBy="overview-title">
      <div className="container">
        <SectionHead id="overview-title" title="Getting started should lead into everyday work."
          lede="I work across onboarding, dashboards, reporting and creator profiles. User interviews inform the flows, and I follow tasks beyond onboarding to understand what people need next."/>
        <div className="cards">
          <article className="card"><span className="card__index">01</span><h3>Getting in is different from getting oriented.</h3><p>Completing the first steps does not explain the wider platform. The design needs to connect onboarding to the information and actions people meet afterwards.</p></article>
          <article className="card"><span className="card__index">02</span><h3>A profile has more than one context.</h3><p>A creator viewed in the product and a creator viewed through the browser extension have different amounts of space and different starting points. The hierarchy has to reflect that.</p></article>
        </div>
      </div>
    </Section>

    <Section id="design" band labelledBy="design-title">
      <div className="container">
        <SectionHead id="design-title" title="Give the next step a clear place."
          lede="Keep the next action beside the information that supports it, and give secondary detail less weight."/>
        <figure>
          <div className="figure figure--framed"><MediaImage src="/images/reel/sheer-profile.webp" width={1200} height={684} loading="lazy"
            alt="Sheer public-search profile: Instagram link and Add to list above the creator summary, average performance below, creator details on the right"/></div>
          <figcaption className="figcaption">Public search · creator profile prototype</figcaption>
        </figure>
      </div>
    </Section>

    <Section id="profile" labelledBy="profile-title">
      <div className="container">
        <SectionHead id="profile-title" title="Reading a creator profile."
          lede="Three areas answer the questions a team asks first: who is this, how do they perform, and do they fit?"/>
        <ProfileExplorer/>
      </div>
    </Section>

    <Section id="extension" band labelledBy="extension-title">
      <div className="container split">
        <div>
          <h2 id="extension-title">What belongs in the extension?</h2>
          <div className="prose">
            <p>Inside Sheer, the profile has room for an overview, performance and audience data. The browser extension opens beside a creator’s social account, where their posts are already visible.</p>
            <p>My proposal was to open on Creator Details, keep Overview available and remove the separate Posts tab. The panel can then answer what the social page leaves out.</p>
          </div>
        </div>
        <div className="figure"><MediaImage src="/images/highlights/editorial-sheer-2.webp" width={1536} height={1024} loading="lazy" alt="Browser extension open beside an Instagram profile, showing Creator Details"/></div>
      </div>
    </Section>

    <Section id="craft" labelledBy="craft-title">
      <div className="container">
        <SectionHead id="craft-title" title="Consistency lives in the small decisions."
          lede="Shared patterns for pagination, chips and language keep the product familiar. The extension uses the same conventions in a more focused layout."/>
        <ol className="steps">{decisions.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.copy}</p></li>)}</ol>
      </div>
    </Section>

    <Section id="outcome" band labelledBy="outcome-title">
      <div className="container reflection">
        <div>
          <h2 id="outcome-title" className="h2">An ongoing body of product work.</h2>
          <p className="lede" style={{ marginTop: 'var(--space-5)', maxWidth: '44ch' }}>A working creator-profile prototype sits within ongoing onboarding and reporting work. The next step is to check these decisions against real tasks.</p>
          <a className="btn btn--primary" style={{ marginTop: 'var(--space-6)' }} href="https://sheer-profile-prototype.paulbader.chatgpt.site" target="_blank" rel="noreferrer">Explore the profile prototype<ArrowUpRight aria-hidden="true"/></a>
        </div>
        <div>
          <p className="eyebrow" style={{ marginBottom: 'var(--space-4)' }}>What the next round should answer</p>
          <ul className="reflection__questions">
            <li>Can people identify a useful next step after onboarding?</li>
            <li>Do the profile and extension give enough context to assess a creator?</li>
          </ul>
        </div>
      </div>
    </Section>
  </CaseLayout>;
}
