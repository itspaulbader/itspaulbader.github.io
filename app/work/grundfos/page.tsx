import { ArrowRight, CalendarClock, ShieldCheck, Gauge } from 'lucide-react';
import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';
import { Highlights } from '@/components/site/highlights';
import { Chapter } from '@/components/site/chapter';
import { CardCarousel, IconCards, MediaRows, ModelCompare, ProductCards, Questions, StatBlocks, Triptych } from '@/components/site/product-sections';
import { GuideViewer, HelpFragment, PaperPage, ProgressFragment, SheetToPhoneBanner, SkipFragment } from '@/components/grundfos/grundfos-chapters';

// The Grundfos case study. Each chapter uses one section layout of Apple's iPhone 17 page
// (components/site/product-sections.tsx), filled with visuals drawn for this case.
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
];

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

    {/* iPhone 17 "Cameras.": media rows, alternating sides. */}
    <Chapter id="problem" eyebrow="The problem."
      title="Paper couldn’t keep up."
      intro={<><strong>The summit ran on a printed booklet.</strong> Familiar and easy to carry, but fixed the moment it went to print.</>}>
      <div className="container"><MediaRows items={[
        { eyebrow: 'Schedule', title: 'Sessions moved. Paper didn’t.', media: <PaperPage/>,
          text: <><b>When a session moved,</b> every printed copy still showed the original time or room.</> },
        { eyebrow: 'People', title: 'A name, but no face.', media: <img src="/images/grundfos/editorial/profile.webp" alt="A colleague profile with portrait, role and introduction" loading="lazy"/>,
          text: <><b>Even with a name,</b> attendees had to scan printed profiles page by page to put a face to it.</> },
        { eyebrow: 'Places', title: 'The right room, in the right building.', media: <img src="/images/grundfos/editorial/event.webp" alt="Session details with the venue map" loading="lazy"/>,
          text: <><b>Visitors from abroad</b> needed help finding the right building on site.</> },
      ]}/></div>
    </Chapter>

    {/* iPhone 17 "A19 chip.": big stat blocks. */}
    <Chapter id="research" tone="band" eyebrow="Research."
      title="125 attendees. One clear ask."
      intro={<><strong>A survey across 8 departments, then interviews.</strong> “Knowing more about other attendees helps break the ice and makes networking easier.”</>}>
      <div className="container"><StatBlocks note="Share of 125 surveyed participants who wanted each feature in a mobile guide." items={[
        { label: 'Schedule updates', value: '90%', caption: 'wanted to know when a session moves.' },
        { label: 'Participant profiles', value: '75%', caption: 'wanted to put names to faces.' },
        { label: 'Interactive maps', value: '65%', caption: 'wanted help finding the building.' },
      ]}/></div>
    </Chapter>

    {/* iPhone 17 "All in the family.": a triptych and one paragraph. */}
    <Chapter id="brochure" eyebrow="A deliberate trade-off."
      title="Paper stayed. A code kept it current.">
      <div className="container"><Triptych
        images={[
          <img key="b" src="/images/grundfos/sample-summit-programme.webp" alt="The blue summit booklet beside its two-page timetable" loading="lazy"/>,
          <img key="q" src={source + 'qr.webp'} alt="A participant scanning the QR code on a Leaders Summit poster" loading="lazy"/>,
          <img key="p" src="/images/grundfos/editorial/login.webp" alt="The guide’s sign-in screen" loading="lazy"/>,
        ]}
        text={<><b>The survey supported a mobile app,</b> but also raised questions about privacy and switching formats mid-summit. So the brochure stayed, and one QR code on it, on posters and beside conference rooms opened the current programme.</>}/></div>
    </Chapter>

    {/* iPhone 17 "Worth the upgrade?": pick one, the tiles follow. */}
    <Chapter id="benchmark" tone="band" eyebrow="Benchmark."
      title="What other event apps did well."
      intro={<><strong>I compared three event apps</strong> on programme changes, networking and wayfinding.</>}>
      <div className="container"><ModelCompare prompt="Select an app to see what it taught us:" options={apps.map(app => ({
        name: app.name, mark: <AppLogo logo={app.logo}/>,
        tiles: [{ value: app.focus, label: 'Focus' }, { value: app.features, label: 'What it does well' }, { value: app.takeaway, label: 'Takeaway for Grundfos' }],
        media: <img src={`${source}${app.logo}.webp`} alt={`${app.name} screens from the benchmark`} loading="lazy" width={1162} height={878}/>,
      }))}/></div>
    </Chapter>

    {/* iPhone 17 "Upgrade to iPhone." split banner, then "Our values lead the way." cards. */}
    <Chapter id="platform" eyebrow="Platform."
      title="Built inside Microsoft 365."
      intro={<><strong>Power Apps worked with the accounts employees already used,</strong> and Excel gave the communications team a familiar way to edit event details.</>}>
      <div className="container">
        <SheetToPhoneBanner/>
        <div style={{ marginTop: 20 }}><IconCards columns={3} label="What Power Apps meant" items={[
          { icon: <Gauge/>, name: 'Slower with larger datasets', lede: 'So navigation stayed shallow, with the schedule and directory as their own entry points.' },
          { icon: <ShieldCheck/>, name: 'Accounts people already had', lede: 'Sign-in with the company Microsoft account, no new password.' },
          { icon: <CalendarClock/>, name: 'Less control over styling', lede: 'And limited offline access, in exchange for a tool the team could run.' },
        ]}/></div>
      </div>
    </Chapter>

    {/* iPhone 17 "Accessories.": three product cards. */}
    <Chapter id="testing" tone="band" eyebrow="Testing."
      title="19 people. 5 tasks. 3 fixes."
      intro={<><strong>I tested the routes</strong> from sign-in to the agenda, session details and colleague profiles. Registration needed clearer feedback, and people asked how long it would take. These changes were proposed.</>}>
      <div className="container"><ProductCards items={[
        { title: 'Show progress.', text: 'People asked how long registration would take.', visual: <ProgressFragment/> },
        { title: 'Skip what’s optional.', text: 'Only what is needed stands between people and the programme.', visual: <SkipFragment/> },
        { title: 'Help where it’s needed.', text: 'Guidance right where questions came up in testing.', visual: <HelpFragment/> },
      ]}/></div>
    </Chapter>

    {/* iPhone 17 "Design.": pills beside the product. */}
    <Chapter id="guide" eyebrow="The guide."
      title="Take it for a spin."
      intro={<><strong>A working reconstruction of the original app.</strong> Pick a part, then tap around the phone.</>}>
      <div className="container"><GuideViewer/></div>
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
