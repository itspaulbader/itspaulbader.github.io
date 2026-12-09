import { ArrowRight } from 'lucide-react';
import { SiteNav } from '@/components/site/nav';
import { SiteFooter } from '@/components/site/footer';
import { Section, SectionHead } from '@/components/site/section';
import { ProjectCards } from '@/components/site/project-cards';
import { IntroCarousel } from '@/components/home/intro-carousel';
import { MediaImage } from '@/components/media-image';

export default function Home() {
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <SiteNav page="home"/>
    <main id="main">
      <section className="home-hero" aria-labelledby="intro-title">
        <h1 id="intro-title" className="home-greeting">
          <span lang="en">Hi!</span> <span lang="ro">Bună!</span> <span lang="da">Hej!</span>
          <span className="sr-only"> I’m Paul Bader, a product and brand designer in Copenhagen.</span>
        </h1>
        <IntroCarousel/>
      </section>

      <Section id="work" labelledBy="work-title">
        <div className="container">
          <SectionHead id="work-title" title={<>A closer look<br/>at the work.</>}
            lede="From the question that started it to the decisions that shaped it."/>
          <ProjectCards/>
        </div>
      </Section>

      <Section className="home-about" labelledBy="home-about-title">
        <div className="container home-about__grid">
          <figure className="home-about__photo">
            <MediaImage src="/images/paul-portrait.webp" alt="Paul smiling beside the Bershka self-checkout" width={1100} height={1537} loading="lazy"/>
            <figcaption className="ts-chip"><span><b>Paul Bader</b><small>Product &amp; brand designer</small></span></figcaption>
          </figure>
          <div className="home-about__card">
            <span className="work-cover-company"><MediaImage src="/images/paul-avatar.jpg" alt="" width={28} height={28}/>About</span>
            <h2 id="home-about-title">A little more about me.</h2>
            <p>The roles behind these projects, how I work, and where to find me.</p>
            <a className="btn btn--primary home-about__link" href="/about">Go to About<ArrowRight aria-hidden="true"/></a>
          </div>
        </div>
      </Section>
    </main>
    <SiteFooter/>
  </>;
}
