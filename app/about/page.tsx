import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { SiteNav } from '@/components/site/nav';
import { SiteFooter } from '@/components/site/footer';
import { Section, SectionHead } from '@/components/site/section';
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
  { kind: 'Watching', title: 'American Horror Story: 13', by: 'FX', cover: '/images/shelf/ahs-13.webp', width: 480, height: 600 },
  { kind: 'Watching', title: 'The Gilded Age', by: 'HBO', cover: '/images/shelf/gilded-age.webp', width: 480, height: 711 },
  { kind: 'Reading', title: 'A Clash of Kings', by: 'George R. R. Martin', cover: '/images/shelf/clash-of-kings.webp', width: 299, height: 450 },
  { kind: 'Listening', title: 'Detour', by: 'Album', cover: '/images/shelf/detour.webp', width: 600, height: 600 },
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
          <div>
            <h1 id="about-title" className="h-display">About.</h1>
            <p className="lede about-hero__summary">{cv.summary}</p>
            <div className="about-hero__actions">
              <a className="btn btn--primary" href="/downloads/paul-bader-cv.pdf" download>Download CV<Download aria-hidden="true"/></a>
              <a className="btn btn--secondary" href={cv.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight aria-hidden="true"/></a>
            </div>
          </div>
          <aside className="contact-card" aria-label="Contact">
            <div className="contact-card__identity">
              <MediaImage src="/images/paul-avatar.jpg" alt="" width={72} height={72}/>
              <p>{cv.name}<small>{cv.title}</small></p>
            </div>
            <dl className="contact-card__facts">
              <div><dt>Based in</dt><dd>{cv.location}</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${cv.email}`}>{cv.email}</a></dd></div>
            </dl>
            <CopyEmail email={cv.email}/>
          </aside>
        </div>
      </section>

      <Section id="experience" labelledBy="experience-title">
        <div className="container">
          <SectionHead id="experience-title" title="Experience." lede="Product, UX and brand design across SaaS, start-ups and in-house communications."/>
          <Accordion type="single" collapsible defaultValue={cv.experience[0].id} className="timeline">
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
      </Section>

      <Section id="education" band labelledBy="education-title">
        <div className="container">
          <SectionHead id="education-title" title="Education and learning."/>
          <div className="cards">
            {cv.education.map(item => <article className="card edu-card" key={item.title}>
              <Logo src={educationLogos[item.school]} name={item.school}/>
              <p className="eyebrow">{item.dates}</p>
              <h3>{item.title}</h3>
              <p>{item.school}. {item.focus}</p>
            </article>)}
          </div>
          <ul className="cert-list" aria-label="Certifications">
            {cv.certifications.map(item => <li key={item.title}>
              <Logo src={educationLogos[item.provider]} name={item.provider}/>
              <span><strong>{item.title}</strong>{item.provider}</span>
            </li>)}
          </ul>
        </div>
      </Section>

      <Section id="skills" labelledBy="skills-title">
        <div className="container about-skills">
          <div>
            <h2 id="skills-title" className="h2">Tools and methods.</h2>
            <ul className="tag-list">{cv.skills.map(skill => <li className="tag" key={skill}>{skill}</li>)}</ul>
          </div>
          <div>
            <h2 className="h2">Languages.</h2>
            <ul className="tag-list">{cv.languages.map(language => <li className="tag" key={language}>{language}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section id="shelf" band labelledBy="shelf-title">
        <div className="container">
          <SectionHead id="shelf-title" title="Off the clock." lede="What I’m watching, reading and listening to right now."/>
          <ul className="shelf" aria-label="Currently on my shelf">
            {shelf.map(item => <li className={`shelf__item shelf__item--${item.width === item.height ? 'square' : 'tall'}`} key={item.title}>
              <span className="shelf__stand"><MediaImage className="shelf__cover" src={item.cover} alt="" width={item.width} height={item.height} loading="lazy"/></span>
              <p className="eyebrow">{item.kind}</p>
              <p className="shelf__title">{item.title}<small>{item.by}</small></p>
            </li>)}
          </ul>
        </div>
      </Section>
    </main>
    <SiteFooter/>
  </>;
}
