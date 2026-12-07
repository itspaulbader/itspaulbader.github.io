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
        <div className="container home-about__inner">
          <div className="home-about__identity">
            <MediaImage src="/images/paul-avatar.jpg" alt="" width={76} height={76} loading="lazy"/>
            <span>Paul Bader<small>Product & brand designer, Copenhagen</small></span>
          </div>
          <div className="home-about__copy">
            <h2 id="home-about-title" className="h2">A little more about me.</h2>
            <p className="lede">The roles behind these projects, how I work, and where to find me.</p>
            <a className="text-link" href="/about">Go to About <ArrowRight aria-hidden="true"/></a>
          </div>
        </div>
      </Section>
    </main>
    <SiteFooter/>
  </>;
}
