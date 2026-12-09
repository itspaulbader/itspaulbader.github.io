import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { SiteNav } from '@/components/site/nav';
import { SiteFooter } from '@/components/site/footer';
import { Chapter } from '@/components/site/chapter';
import { CopyEmail } from '@/components/site/copy-email';
import { MediaImage } from '@/components/media-image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cv } from '@/content/site';

export const metadata = {
  title: 'About · Paul Bader',
  description: 'Experience, education and contact details for Paul Bader, product and brand designer in Copenhagen.',
};

// Off-the-clock shelf. Covers are small identifying images only; sources are in public/images/shelf/.
const shelf = [
  { kind: 'Watching', title: 'The Gilded Age', by: 'HBO', cover: '/images/shelf/gilded-age.webp', width: 480, height: 711 },
  { kind: 'Reading', title: 'A Clash of Kings', by: 'George R. R. Martin', cover: '/images/shelf/clash-of-kings.webp', width: 299, height: 450 },
  { kind: 'Listening', title: 'Detour', by: 'Album', cover: '/images/shelf/detour.webp', width: 600, height: 600 },
];

// Brand and visual work, linking out to the full shots on Dribbble.
const dribbble = 'https://dribbble.com/itspaulbader';
const shots = [
  { title: 'Meta Learn', kind: 'Brand and app launch', image: 'meta-learn', href: '/shots/25290402-Meta-Learn', width: 1200, height: 900 },
  { title: 'Alvas.ai', kind: 'Identity and investor deck', image: 'alvas', href: '/shots/25290490-Alvas', width: 1200, height: 900 },
  { title: 'Chicago Burger House', kind: 'Identity and packaging', image: 'chicago-burger-house', href: '/shots/20758611-Chicago-Burger-House', width: 1200, height: 900 },
  { title: 'Polaris', kind: 'Banking app UI', image: 'polaris', href: '/shots/20758521-Polaris', width: 1200, height: 810 },
  { title: 'Grundfos', kind: 'Corporate brand and print', image: 'grundfos', href: '/shots/20758621-Grundfos', width: 1200, height: 810 },
  { title: 'Custimy', kind: 'Product marketing', image: 'custimy', href: '/shots/22894246-Custimy', width: 1200, height: 800 },
];

const educationLogos: Record<string, string> = {
  'University College of Northern Denmark': '/images/education/ucn.svg',
  'Business Academy Aarhus': '/images/education/baaa.ico',
  'Interaction Design Foundation': '/images/education/ixdf.svg',
  Google: '/images/education/google.png',
};

function Logo({ src, name }: { src?: string; name: string }) {
  return src
    ? <MediaImage className="logo-tile" src={src} alt="" width={44} height={44}/>
    : <span className="logo-tile logo-tile--initials" aria-hidden="true">{name.split(' ').map(word => word[0]).join('').slice(0, 2)}</span>;
}

export default function About() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteNav page="about"/>
    <main id="main">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="container about-hero__inner">
          <div className="about-hero__copy">
            <p className="chapter__eyebrow">About.</p>
            <h1 id="about-title" className="about-hero__title">Hi, I’m Paul.</h1>
            <p className="about-hero__summary">{cv.summary}</p>
            <div className="about-hero__actions">
              <a className="btn btn--primary" href="/downloads/paul-bader-cv.pdf" download>Download CV<Download aria-hidden="true"/></a>
              <a className="btn btn--secondary" href={cv.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight aria-hidden="true"/></a>
            </div>
            <dl className="about-hero__facts">
              <div><dt>Based in</dt><dd>{cv.location}</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${cv.email}`}>{cv.email}</a><CopyEmail email={cv.email}/></dd></div>
            </dl>
          </div>
          <figure className="about-portrait">
            <MediaImage src="/images/paul-portrait.webp" alt="Paul smiling beside the Bershka self-checkout" width={1100} height={1537}/>
            <figcaption className="ts-chip"><span><b>{cv.name}</b><small>{cv.title}</small></span></figcaption>
          </figure>
        </div>
      </section>

      <Chapter id="experience" tone="band" eyebrow="Experience."
        title="From in-house to start-ups."
        intro={<><strong>Product, UX and brand design</strong> across SaaS, start-ups and in-house communications.</>}>
        <div className="container">
          <Accordion type="single" collapsible defaultValue={cv.experience[0].id} className="timeline about-panel">
            {cv.experience.map(job => <AccordionItem key={job.id} value={job.id} className="accordion-item timeline__item">
              <AccordionTrigger className="accordion-trigger timeline__trigger">
                <Logo src={job.logo || undefined} name={job.company}/>
                <span className="timeline__title"><strong>{job.company}</strong><span>{job.role}</span></span>
                <span className="timeline__years">{job.years}</span>
              </AccordionTrigger>
              <AccordionContent className="accordion-body timeline__body">
                <p className="timeline__dates">{job.dates}</p>
                <p>{job.description}</p>
                {job.caseId && <a className="text-link" href={`/work/${job.caseId}`}>Read the {job.company} case<ArrowRight aria-hidden="true"/></a>}
              </AccordionContent>
            </AccordionItem>)}
          </Accordion>
        </div>
      </Chapter>

      <Chapter id="education" eyebrow="Education."
        title="Where I learned the craft."
        intro={<><strong>Two degrees and a few courses</strong> in interaction design, research and communication.</>}>
        <div className="container">
          <div className="about-edu">
            {cv.education.map(item => <article className="about-tile" key={item.title}>
              <Logo src={educationLogos[item.school]} name={item.school}/>
              <p className="about-tile__kicker">{item.dates}</p>
              <h3>{item.title}</h3>
              <p>{item.school}. {item.focus}</p>
            </article>)}
          </div>
          <ul className="cert-list about-panel" aria-label="Certifications">
            {cv.certifications.map(item => <li key={item.title}>
              <Logo src={educationLogos[item.provider]} name={item.provider}/>
              <span><strong>{item.title}</strong>{item.provider}</span>
            </li>)}
          </ul>
        </div>
      </Chapter>

      <Chapter id="skills" tone="band" eyebrow="Toolkit."
        title="What I work with."
        intro={<><strong>The tools and methods I reach for,</strong> and the languages I work in.</>}>
        <div className="container about-skills">
          <section className="about-tile" aria-labelledby="tools-title">
            <h3 id="tools-title">Tools and methods</h3>
            <ul className="tag-list">{cv.skills.map(skill => <li className="tag" key={skill}>{skill}</li>)}</ul>
          </section>
          <section className="about-tile" aria-labelledby="languages-title">
            <h3 id="languages-title">Languages</h3>
            <ul className="about-langs">{cv.languages.map(language => { const [name, level] = language.split(' · '); return <li key={language}><b>{name}</b><span>{level}</span></li>; })}</ul>
          </section>
        </div>
      </Chapter>

      <Chapter id="visual-work" eyebrow="Brand and visual work."
        title="Outside the case studies."
        intro={<><strong>Identities, packaging, launch campaigns and app UI,</strong> with the full shots on Dribbble.</>}
        action={<a className="btn btn--secondary" href={dribbble} target="_blank" rel="noreferrer">More on Dribbble<ArrowUpRight aria-hidden="true"/></a>}>
        <div className="container">
          <ul className="shots" aria-label="Selected shots on Dribbble">
            {shots.map(shot => <li key={shot.title}>
              <a className="shot" href={`https://dribbble.com${shot.href}`} target="_blank" rel="noreferrer">
                <span className="shot__media"><MediaImage src={`/images/dribbble/${shot.image}.webp`} alt="" width={shot.width} height={shot.height} loading="lazy"/></span>
                <span className="shot__text"><strong>{shot.title}</strong><span>{shot.kind}</span></span>
                <ArrowUpRight className="shot__icon" aria-hidden="true"/>
              </a>
            </li>)}
          </ul>
        </div>
      </Chapter>

      <Chapter id="shelf" tone="band" eyebrow="Off the clock."
        title="Watching, reading, listening."
        intro={<><strong>What’s on right now,</strong> away from the screen designs.</>}>
        <div className="container">
          <ul className="shelf" aria-label="Currently on my shelf">
            {shelf.map(item => <li className={`shelf__item shelf__item--${item.width === item.height ? 'square' : 'tall'}`} key={item.title}>
              <span className="shelf__stand"><MediaImage className="shelf__cover" src={item.cover} alt="" width={item.width} height={item.height} loading="lazy"/></span>
              <p className="eyebrow">{item.kind}</p>
              <p className="shelf__title">{item.title}<small>{item.by}</small></p>
            </li>)}
          </ul>
        </div>
      </Chapter>
    </main>
    <SiteFooter/>
  </>;
}
