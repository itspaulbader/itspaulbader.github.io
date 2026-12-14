import { CaseLayout } from '@/components/site/case-layout';
import { CaseHero } from '@/components/site/case-hero';

// The finished Sheer case lives in components/sheer/onboarding-case.tsx and is not published yet.
export const metadata = {
  title: 'Sheer — Coming soon · Paul Bader',
  description: 'A case study on onboarding at Sheer, coming soon.',
  robots: { index: false },
};

export default function SheerComingSoon() {
  return <CaseLayout id="sheer">
    <CaseHero tone="dark" company="Sheer" logo="/images/sheer-icon.jpeg" titleWidth={10}
      title="Getting started with Sheer."
      deck="This case study is coming soon. Until then, have a look at my other work below."
      image={{ src: '/images/sheer-red-couch.webp', width: 2200, height: 1401, alt: 'Sheer on a laptop resting on a sculptural red couch' }}
      style={{ '--hero-focus': '70% center', '--hero-focus-mobile': '72% center' } as React.CSSProperties}/>
  </CaseLayout>;
}
