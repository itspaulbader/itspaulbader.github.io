import { ArrowRight } from 'lucide-react';
import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';
import { Highlights } from '@/components/site/highlights';
import { Section, SectionHead } from '@/components/site/section';
import { CtaBand } from '@/components/site/cta-band';
import { MediaImage } from '@/components/media-image';
import { GrundfosJourney } from '@/components/grundfos/journey';
import { ScreenExplorer } from '@/components/grundfos/screen-explorer';

export const metadata = {
  title: 'Grundfos — From print to PowerApp · Paul Bader',
  description: 'How participant research shaped the mobile guide I designed and built for the Grundfos Leaders Summit.',
};

const source = '/images/grundfos/source/';
const priorities = [
  { label: 'Schedule updates', value: 90 },
  { label: 'Participant profiles', value: 75 },
  { label: 'Interactive maps', value: 65 },
];
const apps = [
  { name: 'Attendify', logo: 'attendify', focus: 'Engagement', features: 'Attendee feed, profiles, messaging and engagement insights.', takeaway: 'Make it easier for participants to find and connect with each other.' },
  { name: 'EventMobi', logo: 'eventmobi', focus: 'Customisation', features: 'Live updates, polls, Q&A, gamification and meeting scheduling.', takeaway: 'Keep participants informed as the event changes.' },
  { name: 'Cvent', logo: 'cvent', focus: 'Event management', features: 'Registration, personalised schedules, speaker profiles and maps.', takeaway: 'Connect the agenda with the people and places behind it.' },
];

function AppLogo({ logo }: { logo: string }) {
  if (logo === 'attendify') return <span aria-hidden="true" className="app-logo app-logo--sprite"/>;
  return <img aria-hidden="true" alt="" className="app-logo" src={`/images/grundfos/benchmark-logos/${logo === 'cvent' ? 'cvent.ico' : 'eventmobi.svg'}`} width={32} height={32}/>;
}

export default function GrundfosCase() {
  return <CaseLayout id="grundfos">
    <CaseHero tone="dark" company="Grundfos" logo="/images/grundfos-icon.png" titleWidth={9}
      title="From print to PowerApp."
      deck="For the Leaders Summit, I designed and built a mobile guide that kept the programme up to date and helped attendees find each other."
      image={{ src: '/images/reel/grundfos-guide.webp', mobile: '/images/grundfos-mobile.webp', width: 1200, height: 756, alt: 'Colleague profiles and the summit programme against a mountain backdrop' }}
      style={{ '--hero-focus': '72% center', '--hero-focus-mobile': 'center bottom' } as React.CSSProperties}/>

    <div className="container">
      <dl className="case-facts">
        <div><dt>Role</dt><dd>Visual design, internal communications, event art direction</dd></div>
        <div><dt>Timeline</dt><dd>4 months</dd></div>
        <div><dt>Tools</dt><dd>Power Apps, Excel, Microsoft 365</dd></div>
        <div><dt>Research</dt><dd>Survey of 125, interviews, usability test with 19</dd></div>
      </dl>
    </div>

    <Highlights items={[
      { title: 'Plans change. Everyone stays up to date.', tone: 'dark', image: '/images/grundfos/highlights/guide-1.webp', alt: 'The summit guide showing the day’s updated programme', copyWidth: '46%' },
      { title: 'A familiar face. Before the first hello.', image: '/images/grundfos/highlights/guide-2.webp', alt: 'A colleague profile with portrait, role and introduction', copyWidth: '46%' },
      { title: 'The next session. The right place.', image: '/images/grundfos/highlights/guide-3.webp', alt: 'Session details with the venue map', copyWidth: '46%' },
      { title: 'From paper to pocket.', image: '/images/grundfos/highlights/guide-4.webp', alt: 'The printed programme beside the mobile guide', copyWidth: '40%' },
    ]}/>

    <Section id="overview" labelledBy="overview-title">
      <div className="container">
        <SectionHead id="overview-title" title="The printed programme couldn’t keep up."
          lede="The summit ran on a printed booklet. It was familiar and easy to carry, but it was fixed the moment it went to print."/>
        <figure className="figure">
          <MediaImage src="/images/grundfos/sample-summit-programme.webp" width={1448} height={1086} loading="lazy"
            alt="Blue summit booklet beside a two-page timetable with eight sessions per day"/>
        </figure>
        <div className="cards" style={{ marginTop: 'var(--space-5)' }}>
          <article className="card card--issue"><p className="eyebrow">Issue</p><h3>Session changes never reached the page.</h3><p>When a session moved, every printed copy still showed the original time or room.</p></article>
          <article className="card card--issue"><p className="eyebrow">Issue</p><h3>Finding a colleague meant searching page by page.</h3><p>Even with a name, attendees had to scan printed profiles to put a face to it.</p></article>
        </div>
      </div>
    </Section>

    <Section id="research" band labelledBy="research-title">
      <div className="container">
        <SectionHead id="research-title" title="What attendees needed."
          lede="In interviews, attendees described missing last-minute changes and struggling to put names to faces. Visitors from abroad also needed help finding the right building."/>
        <figure>
          <div className="stats">
            {priorities.map(item => <div className="stat" key={item.label}>
              <strong>{item.value}%</strong>
              <span>{item.label}</span>
              <div className="stat__bar" aria-hidden="true"><i style={{ '--value': `${item.value}%` } as React.CSSProperties}/></div>
            </div>)}
          </div>
          <figcaption className="figcaption">Features participants wanted in a mobile guide. Survey of 125 participants across 8 departments.</figcaption>
        </figure>
        <blockquote className="quote" style={{ marginTop: 'var(--space-8)' }}>
          “Knowing more about other attendees helps break the ice and makes networking easier.”
          <cite>Leaders Summit participant interview</cite>
        </blockquote>
      </div>
    </Section>

    <Section id="brochure" labelledBy="brochure-title">
      <div className="container split">
        <div>
          <h2 id="brochure-title">Why the brochure stayed.</h2>
          <div className="prose">
            <p>The survey supported a mobile app. It also raised questions about privacy and how easily people could switch to a new format during the summit.</p>
            <p>We kept the brochure and added a QR code. The same code appeared on posters and beside conference rooms, so attendees could open the current programme wherever they needed it.</p>
          </div>
        </div>
        <div className="figure"><MediaImage src={source + 'qr.webp'} width={1800} height={1012} loading="lazy" alt="A participant scanning the QR code on a Leaders Summit poster"/></div>
      </div>
    </Section>

    <Section id="benchmark" band labelledBy="benchmark-title">
      <div className="container">
        <SectionHead id="benchmark-title" title="What other event apps did well."
          lede="I compared three event apps to see how they handled programme changes, networking and wayfinding. These were the patterns most relevant to the summit."/>
        <table className="compare">
          <caption className="sr-only">Selected findings from the event-app benchmark</caption>
          <thead><tr><th scope="col">Application</th><th scope="col">Focus</th><th scope="col">Notable features</th><th scope="col">Takeaway for Grundfos</th></tr></thead>
          <tbody>{apps.map(app => <tr key={app.name}>
            <td><span className="app"><AppLogo logo={app.logo}/><span>{app.name}<a className="compare__link" href={`${source}${app.logo}.webp`} target="_blank" rel="noreferrer" aria-label={`View ${app.name} benchmark screens`}>View screens</a></span></span></td>
            <td><span className="tag">{app.focus}</span></td>
            <td data-label="Notable features">{app.features}</td>
            <td data-label="Takeaway for Grundfos">{app.takeaway}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </Section>

    <Section id="design" labelledBy="design-title">
      <div className="container">
        <SectionHead id="design-title" title="Building within Microsoft 365."
          lede="Power Apps worked with the accounts employees already used, and Excel gave the communications team a familiar way to edit event details."
          aside={<p>The trade-off was limited control over styling, offline access and performance with larger datasets. I kept navigation shallow and gave the schedule and directory their own entry points.</p>}/>
        <GrundfosJourney/>
      </div>
    </Section>

    <Section id="testing" band labelledBy="testing-title">
      <div className="container">
        <SectionHead id="testing-title" title="Wireframes and usability testing."
          lede="I mapped the routes from sign-in to the agenda, session details and colleague profiles, and tested their order and purpose before adding the summit identity."/>
        <figure className="figure figure--framed">
          <MediaImage src={source + 'wireframes.webp'} width={1800} height={980} loading="lazy" alt="Original low-fidelity wireframes for the event guide"/>
        </figure>
        <div className="testing">
          <div className="stats" style={{ '--cols': 2 } as React.CSSProperties}>
            <div className="stat"><strong>19</strong><span>participants</span></div>
            <div className="stat"><strong>5</strong><span>tasks</span></div>
          </div>
          <p className="lede">Registration needed clearer feedback, and participants asked how long it would take. The proposed changes: show progress, make optional steps skippable and add guidance where questions came up.</p>
        </div>
      </div>
    </Section>

    <Section id="design-details" labelledBy="details-title">
      <div className="container">
        <SectionHead id="details-title" title="Inside the summit guide."
          lede="These are the original app mockups. Choose a view to see how attendees moved through the guide."/>
        <ScreenExplorer/>
      </div>
    </Section>

    <CtaBand id="outcome" title="What changed at the summit."
      image={{ src: '/images/grundfos/conference-stage.avif', alt: 'Two presenters on a conference stage in front of a blue projection' }}
      body="The communications team could update the programme after it went to print. Attendees could check the latest details on their phones, and the team spent less on redesigning printed materials."
      action={<a className="btn btn--light" href="/work/grundfos/prototype?view=login">Explore the interactive reconstruction<ArrowRight aria-hidden="true"/></a>}
      panel={<>
        <h3>What I would check at the next event.</h3>
        <ul className="cta-band__list">
          <li>Can participants find the right information from a printed QR code?</li>
          <li>Can the team update a late change consistently across the guide?</li>
        </ul>
      </>}/>
  </CaseLayout>;
}
