import { ArrowRight } from 'lucide-react';
import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';
import { Highlights } from '@/components/site/highlights';
import { Chapter, ChapterStep } from '@/components/site/chapter';
import { CardCarousel, Questions } from '@/components/site/product-sections';
import { AppPicker, BrochureBento, GuideTour, PaperVersusLive, RegistrationFixes, SheetToPhone, SurveyRings } from '@/components/grundfos/grundfos-chapters';

// The Grundfos case study. Hero, facts, highlights, a summary carousel and a closing chapter over a photo
// are shared with every case; the chapters in between have visuals made for this case.
export const metadata = {
  title: 'Grundfos — From print to PowerApp · Paul Bader',
  description: 'How participant research shaped the mobile guide I designed and built for the Grundfos Leaders Summit.',
};

const source = '/images/grundfos/source/';
const RECONSTRUCTION = '/work/grundfos/prototype?view=login';

function AppLogo({ logo }: { logo: string }) {
  if (logo === 'attendify') return <span aria-hidden="true" className="app-logo app-logo--sprite"/>;
  return <img aria-hidden="true" alt="" className="app-logo" src={`/images/grundfos/benchmark-logos/${logo === 'cvent' ? 'cvent.ico' : 'eventmobi.svg'}`} width={32} height={32}/>;
}
const apps = [
  { name: 'Attendify', logo: 'attendify', focus: 'Engagement', features: 'Attendee feed, profiles, messaging and engagement insights.', takeaway: 'Make it easier for participants to find and connect with each other.' },
  { name: 'EventMobi', logo: 'eventmobi', focus: 'Customisation', features: 'Live updates, polls, Q&A, gamification and meeting scheduling.', takeaway: 'Keep participants informed as the event changes.' },
  { name: 'Cvent', logo: 'cvent', focus: 'Event management', features: 'Registration, personalised schedules, speaker profiles and maps.', takeaway: 'Connect the agenda with the people and places behind it.' },
].map(app => ({ ...app, logo: <AppLogo logo={app.logo}/>, screens: `${source}${app.logo}.webp` }));

const summary = [
  { title: 'Sign in with a work account.', text: 'The company Microsoft account, from an email invitation or a QR code.', visual: <img className="alt-carousel__photo" src="/images/grundfos/editorial/login.webp" alt="" loading="lazy"/> },
  { title: 'Today’s programme, kept current.', text: 'The communications team edits event details in Excel.', visual: <img className="alt-carousel__screen" src="/images/grundfos/atlas/today.webp" alt="" loading="lazy"/> },
  { title: 'Every session, with a map.', text: 'Time, room, agenda and the building’s address.', visual: <img className="alt-carousel__photo" src="/images/grundfos/editorial/event.webp" alt="" loading="lazy"/> },
  { title: 'Put a face to a name.', text: 'A directory of colleagues with photo, role and biography.', visual: <img className="alt-carousel__photo" src="/images/grundfos/editorial/profile.webp" alt="" loading="lazy"/> },
  { title: 'One QR code, everywhere.', text: 'On the brochure, on posters and beside conference rooms.', visual: <img className="alt-carousel__photo" src={source + 'qr.webp'} alt="" loading="lazy"/> },
];

export default function GrundfosCase() {
  return <CaseLayout id="grundfos" className="case--chapters">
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

    <Chapter id="problem" tone="band" eyebrow="The problem."
      title="The printed programme couldn’t keep up."
      intro={<><strong>The summit ran on a printed booklet.</strong> It was familiar and easy to carry, but it was fixed the moment it went to print, and finding a colleague meant scanning printed profiles page by page.</>}>
      <div className="container"><PaperVersusLive/></div>

      <ChapterStep id="needs" title="What 125 attendees asked for."
        intro={<p className="chapter__step-intro">A survey across 8 departments, then interviews. People missed last-minute changes, struggled to put names to faces, and visitors from abroad needed help finding the right building.</p>}>
        <div className="container">
          <SurveyRings note="Share of participants who wanted each feature in a mobile guide." items={[
            { value: 90, label: 'Schedule updates', detail: 'Know when a session moves.' },
            { value: 75, label: 'Participant profiles', detail: 'Put names to faces.' },
            { value: 65, label: 'Interactive maps', detail: 'Find the right building.' },
          ]}/>
          <blockquote className="gx-quote">“Knowing more about other attendees helps break the ice and makes networking easier.”<cite>Leaders Summit participant interview</cite></blockquote>
        </div>
      </ChapterStep>
    </Chapter>

    <Chapter id="brochure" eyebrow="A deliberate trade-off."
      title="Paper stayed. A code made it current."
      intro={<><strong>The survey supported a mobile app,</strong> but also raised questions about privacy and how easily people could switch formats mid-summit. So the brochure stayed, with a QR code that opens the current programme.</>}>
      <div className="container"><BrochureBento
        brochure={<img src="/images/grundfos/sample-summit-programme.webp" alt="The blue summit booklet beside its two-page timetable" loading="lazy" width={1448} height={1086}/>}
        poster={<img src={source + 'qr.webp'} alt="A participant scanning the QR code on a Leaders Summit poster" loading="lazy" width={1800} height={1012}/>}/></div>
    </Chapter>

    <Chapter id="benchmark" tone="band" eyebrow="Benchmark."
      title="Three event apps, three lessons."
      intro={<><strong>I compared how event apps handled</strong> programme changes, networking and wayfinding. Pick one to see its screens.</>}>
      <div className="container"><AppPicker apps={apps}/></div>
    </Chapter>

    <Chapter id="platform" eyebrow="Platform."
      title="Edit in Excel. Live on every phone."
      intro={<><strong>Power Apps worked with the accounts employees already used,</strong> and Excel gave the communications team a familiar way to edit event details.</>}>
      <div className="container">
        <SheetToPhone/>
        <ul className="gx-tradeoffs" aria-label="Trade-offs of Power Apps">
          <li><b>Less styling control.</b>Power Apps limits how far the interface can be customised.</li>
          <li><b>Limited offline access.</b>Power Apps works best with a connection.</li>
          <li><b>Slower with larger datasets.</b>I kept navigation shallow, with the schedule and directory as their own entry points.</li>
        </ul>
      </div>
    </Chapter>

    <Chapter id="testing" tone="band" eyebrow="Testing."
      title="19 people. 5 tasks. 3 fixes."
      intro={<><strong>I tested the routes</strong> from sign-in to the agenda, session details and colleague profiles before adding the summit identity. Registration needed clearer feedback, and people asked how long it would take.</>}>
      <div className="container">
        <RegistrationFixes/>
        <p className="gx-reg__caption">The changes proposed after testing, drawn on one registration step.</p>
      </div>
    </Chapter>

    <Chapter id="guide" eyebrow="The guide."
      title="Try the summit guide."
      intro={<><strong>A working reconstruction of the original app.</strong> Jump to a part, then tap around.</>}>
      <div className="container"><GuideTour/></div>
    </Chapter>

    <Chapter id="changes" tone="band" eyebrow="In summary."
      title="What the guide does."
      intro={<><strong>Five things the printed programme couldn’t do,</strong> from signing in to finding the right room.</>}>
      <CardCarousel items={summary} label="What the guide does"/>
    </Chapter>

    <Chapter id="outcome" tone="dark" photo="/images/grundfos/conference-stage.avif" eyebrow="The outcome."
      title="What changed at the summit."
      intro={<><strong>The communications team could update the programme after it went to print.</strong> Attendees could check the latest details on their phones, and the team spent less on redesigning printed materials.</>}
      action={<a className="btn btn--light" href={RECONSTRUCTION}>Explore the interactive reconstruction<ArrowRight aria-hidden="true"/></a>}>
      <div className="container"><Questions title="What I would check at the next event" items={[
        { q: 'Can participants find the right information from a printed QR code?' },
        { q: 'Can the team update a late change consistently across the guide?' },
      ]}/></div>
    </Chapter>
  </CaseLayout>;
}
