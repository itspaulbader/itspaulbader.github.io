import { ArrowRight, CalendarClock, CircleHelp, Gauge, SkipForward, UsersRound } from 'lucide-react';
import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';
import { Highlights } from '@/components/site/highlights';
import { Chapter, ChapterStep } from '@/components/site/chapter';
import { CardCarousel, CompareColumns, FigureCards, IconCards, Questions } from '@/components/site/product-sections';
import { MediaImage } from '@/components/media-image';
import { GrundfosJourney } from '@/components/grundfos/journey';
import { ScreenExplorer } from '@/components/grundfos/screen-explorer';

// The Grundfos case study, built from the same chapter recipe as Bershka:
// hero, facts, highlights, chapters in alternating backgrounds, a summary carousel and a closing chapter over a photo.
export const metadata = {
  title: 'Grundfos — From print to PowerApp · Paul Bader',
  description: 'How participant research shaped the mobile guide I designed and built for the Grundfos Leaders Summit.',
};

const source = '/images/grundfos/source/';
const RECONSTRUCTION = '/work/grundfos/prototype?view=login';

const apps = [
  { name: 'Attendify', logo: 'attendify', focus: 'Engagement', features: 'Attendee feed, profiles, messaging and engagement insights.', takeaway: 'Make it easier for participants to find and connect with each other.' },
  { name: 'EventMobi', logo: 'eventmobi', focus: 'Customisation', features: 'Live updates, polls, Q&A, gamification and meeting scheduling.', takeaway: 'Keep participants informed as the event changes.' },
  { name: 'Cvent', logo: 'cvent', focus: 'Event management', features: 'Registration, personalised schedules, speaker profiles and maps.', takeaway: 'Connect the agenda with the people and places behind it.' },
];

function AppLogo({ logo }: { logo: string }) {
  if (logo === 'attendify') return <span aria-hidden="true" className="app-logo app-logo--sprite"/>;
  return <img aria-hidden="true" alt="" className="app-logo" src={`/images/grundfos/benchmark-logos/${logo === 'cvent' ? 'cvent.ico' : 'eventmobi.svg'}`} width={32} height={32}/>;
}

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

    <Chapter id="overview" tone="band" eyebrow="The problem."
      title="The printed programme couldn’t keep up."
      intro={<><strong>The summit ran on a printed booklet.</strong> It was familiar and easy to carry, but it was fixed the moment it went to print.</>}>
      <div className="container">
        <MediaImage className="chapter__photo" src="/images/grundfos/sample-summit-programme.webp" width={1448} height={1086} loading="lazy"
          alt="Blue summit booklet beside a two-page timetable with eight sessions per day"/>
        <div style={{ marginTop: 20 }}>
          <IconCards columns={2} label="Problems with the printed programme" items={[
            { icon: <CalendarClock/>, name: 'Changes never reached the page', lede: 'When a session moved, every printed copy still showed the original time or room.' },
            { icon: <UsersRound/>, name: 'Finding a colleague took a while', lede: 'Even with a name, attendees had to scan printed profiles page by page to put a face to it.' },
          ]}/>
        </div>
      </div>

      <ChapterStep id="research" title="What attendees needed."
        intro={<p className="chapter__step-intro">In interviews, attendees described missing last-minute changes and struggling to put names to faces. Visitors from abroad also needed help finding the right building.</p>}>
        <div className="container">
          <FigureCards big items={[
            { figure: '90%', title: 'Schedule updates.', label: 'Know when a session moves' },
            { figure: '75%', title: 'Participant profiles.', label: 'Put names to faces' },
            { figure: '65%', title: 'Interactive maps.', label: 'Find the right building' },
          ]} footnote="Features participants wanted in a mobile guide. Survey of 125 participants across 8 departments."/>
          <blockquote className="quote chapter__quote">
            “Knowing more about other attendees helps break the ice and makes networking easier.”
            <cite>Leaders Summit participant interview</cite>
          </blockquote>
        </div>
      </ChapterStep>
    </Chapter>

    <Chapter id="brochure" eyebrow="A deliberate trade-off."
      title="Why the brochure stayed."
      intro={<><strong>The survey supported a mobile app.</strong> It also raised questions about privacy and how easily people could switch to a new format during the summit. We kept the brochure and added a QR code, on posters and beside conference rooms too, so attendees could open the current programme wherever they needed it.</>}>
      <div className="container">
        <MediaImage className="chapter__photo" src={source + 'qr.webp'} width={1800} height={1012} loading="lazy" alt="A participant scanning the QR code on a Leaders Summit poster"/>
      </div>
    </Chapter>

    <Chapter id="benchmark" tone="band" eyebrow="Benchmark."
      title="What other event apps did well."
      intro={<><strong>I compared three event apps</strong> to see how they handled programme changes, networking and wayfinding. These were the patterns most relevant to the summit.</>}>
      <div className="container">
        <CompareColumns label="Event apps compared" items={apps.map(app => ({
          mark: <AppLogo logo={app.logo}/>, name: app.name, tag: app.focus,
          rows: [{ label: 'Notable features', text: app.features }, { label: 'Takeaway for Grundfos', text: app.takeaway }],
          link: { href: `${source}${app.logo}.webp`, label: 'View screens' },
        }))}/>
      </div>
    </Chapter>

    <Chapter id="design" eyebrow="Platform."
      title="Building within Microsoft 365."
      intro={<><strong>Power Apps worked with the accounts employees already used,</strong> and Excel gave the communications team a familiar way to edit event details. The trade-off was less control over styling, offline access and performance with larger datasets, so I kept navigation shallow and gave the schedule and directory their own entry points.</>}>
      <div className="container"><GrundfosJourney/></div>
    </Chapter>

    <Chapter id="testing" tone="band" eyebrow="Testing."
      title="Wireframes and usability testing."
      intro={<><strong>I mapped the routes</strong> from sign-in to the agenda, session details and colleague profiles, and tested their order and purpose with 19 participants and 5 tasks before adding the summit identity.</>}>
      <div className="container"><div className="chapter__panel">
        <MediaImage src={source + 'wireframes.webp'} width={1800} height={980} loading="lazy" alt="Original low-fidelity wireframes for the event guide"/>
      </div></div>
      <ChapterStep id="testing-changes" title="Three proposed changes."
        intro={<p className="chapter__step-intro">Registration needed clearer feedback, and participants asked how long it would take.</p>}>
        <div className="container">
          <IconCards columns={3} label="Changes proposed after testing" items={[
            { icon: <Gauge/>, name: 'Show progress', lede: 'So people know how far along registration they are.' },
            { icon: <SkipForward/>, name: 'Make optional steps skippable', lede: 'Only what is needed stands between people and the programme.' },
            { icon: <CircleHelp/>, name: 'Add guidance', lede: 'Help right where questions came up in testing.' },
          ]}/>
        </div>
      </ChapterStep>
    </Chapter>

    <Chapter id="design-details" eyebrow="The guide."
      title="Inside the summit guide."
      intro={<><strong>These are the original app mockups.</strong> Choose a view to see how attendees moved through the guide.</>}>
      <div className="container"><ScreenExplorer/></div>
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
