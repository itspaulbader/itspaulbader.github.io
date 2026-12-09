import { ArrowRight, CalendarClock, Gauge, QrCode, ShieldCheck } from 'lucide-react';
import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';
import { Highlights } from '@/components/site/highlights';
import { Chapter, ChapterStep } from '@/components/site/chapter';
import { CardCarousel, CaseTimeline, FigureCards, IconCards, Persona, PhotoChips, Questions } from '@/components/site/product-sections';
import { DesignSystem, GuideShowcase, HelpFragment, PaperAndPhone, ProgressFragment, SheetToPhoneBanner, SkipFragment } from '@/components/grundfos/grundfos-chapters';

// The Grundfos case study, built from the same pieces as Bershka (components/site/product-sections.tsx):
// case structure, chapters with icon and figure cards that open details, a picker panel, a device showcase,
// a summary carousel and a closing chapter over a photo.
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
  const file = { attendify: 'attendify-icon.webp', cvent: 'cvent.ico', eventmobi: 'eventmobi.svg' }[logo];
  return <img aria-hidden="true" alt="" className="app-logo" src={`/images/grundfos/benchmark-logos/${file}`} width={32} height={32}/>;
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
        <div><dt>Research</dt><dd>Survey of 125 past participants, interviews, usability test with 19 colleagues</dd></div>
      </dl>
    </div>

    <Highlights items={[
      { title: 'Plans change. Everyone stays up to date.', tone: 'dark', image: '/images/grundfos/highlights/guide-1.webp', alt: 'The summit guide showing the day’s updated programme' , place: 'top-left', copyWidth: '100%', focus: '50% 0%' },
      { title: 'A familiar face. Before the first hello.', image: '/images/grundfos/highlights/guide-2.webp', alt: 'A colleague profile with portrait, role and introduction' , focus: '50% 0%', place: 'bottom-right', copyWidth: '34%', tone: 'dark', copyWidthMobile: '55%', focusMobile: '65% 50%' },
      { title: 'The next session. The right place.', image: '/images/grundfos/highlights/guide-3-cut.webp', alt: 'Session details with the venue map' , place: 'top-center', focus: '50% 0%' },
      { title: 'From paper to pocket.', image: '/images/grundfos/highlights/guide-4.webp', alt: 'The printed programme beside the mobile guide' , place: 'center-left', copyWidth: '40%', copyWidthMobile: '56%', focusMobile: '0% 50%' },
    ]}/>

    <Chapter id="structure" eyebrow="Case structure."
      title="Four months, five phases."
      intro={<><strong>From a survey to a guide in every pocket.</strong> Each phase handed the next something to build on.</>}>
      <div className="container"><CaseTimeline label="Project phases" items={[
        { phase: 'Research', title: 'Survey and interviews.', text: '125 past participants across 8 departments.' },
        { phase: 'Benchmark', title: 'Three event apps.', text: 'Programme changes, networking and wayfinding.' },
        { phase: 'Wireframes', title: 'Routes, then tests.', text: '19 local colleagues, 5 tasks.' },
        { phase: 'Build', title: 'Power Apps and Excel.', text: 'Inside the company’s Microsoft 365.' },
        { phase: 'Summit', title: 'Live on every phone.', text: 'With the printed brochure and one QR code.' },
      ]}/></div>
    </Chapter>

    <Chapter id="problem" tone="band" eyebrow="The problem."
      title="The printed programme couldn’t keep up."
      intro={<><strong>The summit brought together Information Solutions (IS),</strong> with its many departments and teams, and colleagues from eight countries: Denmark, Germany, Russia, the United Arab Emirates, China, South Korea, the Philippines and the US. It ran on a printed booklet: familiar and easy to carry, but fixed the moment it went to print.</>}>
      <div className="container"><PaperAndPhone/></div>

      <ChapterStep id="survey" title="What 125 past participants asked for."
        intro={<p className="chapter__step-intro">A survey to people who had attended earlier summits, then interviews. Three features stood out.</p>}>
        <div className="container">
          <FigureCards big items={[
            { figure: '90%', title: 'Schedule updates.', label: 'Know when a session moves' },
            { figure: '75%', title: 'Participant profiles.', label: 'Put names to faces' },
            { figure: '65%', title: 'Interactive maps.', label: 'Find the right building' },
          ]} footnote="Share of participants who wanted each feature in a mobile guide."/>
        </div>
      </ChapterStep>

      <ChapterStep id="persona" title="Meet Sarah."
        intro={<p className="chapter__step-intro">The survey and interviews, brought together in one attendee. The guide was designed around her day.</p>}>
        <div className="container"><Persona
          photo={<img src="/images/grundfos/sarah-profile.png" alt="Portrait of Sarah" loading="lazy" width={346} height={346}/>}
          name="Sarah"
          role="Head of IT Operations, flying in from the US for the summit."
          tags={['Visiting from abroad', 'New to the site', 'Back-to-back sessions']}
          goals={[
            { figure: '90%', title: 'Know when a session moves.' },
            { figure: '75%', title: 'Put names to faces before the first hello.' },
            { figure: '65%', title: 'Find the right building on a site she doesn’t know.' },
          ]}
          frustrations={[
            'The printed programme still shows the old room after a change.',
            'Finding a colleague means scanning printed profiles page by page.',
            'Little time between sessions to work out where to go.',
          ]}
          quote={{ text: 'Knowing more about other attendees helps break the ice and makes networking easier.', cite: 'Leaders Summit participant interview' }}
          note="A composite persona, not a real attendee. Figures are the share of the 125 past participants surveyed who wanted each feature. Photo: the sample profile used in the guide."/></div>
      </ChapterStep>
      <ChapterStep id="benchmark" title="Three event apps, three lessons."
        intro={<p className="chapter__step-intro">Before designing, I compared how established event apps handle programme changes, networking and wayfinding.</p>}>
        <div className="container"><ul className="gx-bench" aria-label="Event apps compared">
          {apps.map(app => <li key={app.name}>
            <p className="gx-bench__head"><AppLogo logo={app.logo}/><b>{app.name}</b><span>{app.focus}</span></p>
            <p className="gx-bench__well">{app.features}</p>
            <p className="gx-bench__take"><small>Takeaway</small>{app.takeaway}</p>
          </li>)}
        </ul></div>
      </ChapterStep>
    </Chapter>

    <Chapter id="brochure" eyebrow="A deliberate trade-off."
      title="Paper stayed. A code kept it current."
      intro={<><strong>The survey supported a mobile app,</strong> but also raised questions about privacy and switching formats mid-summit. So the brochure stayed, with a QR code on it, on posters and beside conference rooms.</>}>
      <div className="container"><PhotoChips
        photo={<img src={source + 'qr.webp'} alt="A participant scanning the QR code on a Leaders Summit poster" loading="lazy" width={1800} height={1012}/>}
        chips={[
          { icon: <QrCode/>, title: 'One code on every copy', text: 'Opens the current programme.', x: '5%', y: '10%' },
          { icon: <ShieldCheck/>, title: 'Nothing new to learn', text: 'The booklet stays for anyone who prefers paper.', x: '64%', y: '72%' },
        ]}/></div>
    </Chapter>

    <Chapter id="platform" tone="band" eyebrow="Platform."
      title="Built inside Microsoft 365."
      intro={<><strong>Power Apps worked with the accounts employees already used,</strong> and Excel gave the communications team a familiar way to edit event details.</>}>
      <div className="container">
        <SheetToPhoneBanner/>
        <div style={{ marginTop: 20 }}><IconCards columns={3} label="What Power Apps meant" items={[
          { icon: <ShieldCheck/>, name: 'Accounts people already had', lede: 'Sign in with the company Microsoft account.' },
          { icon: <Gauge/>, name: 'Slower with larger datasets', lede: 'So navigation stayed shallow, with the schedule and directory as their own entry points.' },
          { icon: <CalendarClock/>, name: 'Less control over styling', lede: 'And limited offline access, in exchange for a tool the team could run.' },
        ]}/></div>
      </div>
    </Chapter>

    <Chapter id="testing" eyebrow="Testing."
      title="19 colleagues. 5 tasks. 3 fixes."
      intro={<><strong>I tested with a smaller, local group of colleagues,</strong> on the routes from sign-in to the agenda, session details and colleague profiles. Registration needed clearer feedback, and people asked how long it would take.</>}>
      <div className="container"><FigureCards
        items={[
          { figure: 'Fix 1', title: 'Show progress.', label: 'Registration', detail: { eyebrow: 'Proposed after testing', parts: [
            { title: 'What testing showed.', body: 'People asked how long registration would take.' },
            { title: 'The change.', body: <div className="gx-dialog-visual"><ProgressFragment/></div> } ] } },
          { figure: 'Fix 2', title: 'Skip what’s optional.', label: 'Registration', detail: { eyebrow: 'Proposed after testing', parts: [
            { title: 'What testing showed.', body: 'Optional steps stood between people and the programme.' },
            { title: 'The change.', body: <div className="gx-dialog-visual"><SkipFragment/></div> } ] } },
          { figure: 'Fix 3', title: 'Help where it’s needed.', label: 'Registration', detail: { eyebrow: 'Proposed after testing', parts: [
            { title: 'What testing showed.', body: 'Questions came up at the same points in registration.' },
            { title: 'The change.', body: <div className="gx-dialog-visual"><HelpFragment/></div> } ] } },
        ]}
        footnote="Proposed changes, shown on illustrative registration screens."/></div>
    </Chapter>

    <Chapter id="guide" tone="band" eyebrow="The guide."
      title="Take it for a spin."
      intro={<><strong>A working reconstruction of the original app.</strong> Pick a part, then tap around the phone.</>}>
      <GuideShowcase/>
    </Chapter>

    <Chapter id="changes" eyebrow="In summary."
      title="What the guide does."
      intro={<><strong>Five things the printed programme couldn’t do,</strong> from signing in to finding the right room.</>}>
      <CardCarousel items={summary} label="What the guide does"/>
    </Chapter>

    <Chapter id="system" tone="band" eyebrow="Design system."
      title="Small enough to live in Power Apps."
      intro={<><strong>A few colours, one typeface and a handful of components,</strong> reused on every screen, so the guide stayed consistent as the programme changed.</>}>
      <div className="container"><DesignSystem/></div>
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
