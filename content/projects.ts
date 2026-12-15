export type CaseId = 'bershka' | 'sheer' | 'grundfos';

export const projects: { id: CaseId; company: string; logo: string; title: string; description: string; image: string; mobileImage?: string; /** Shown on the homepage without a link while the case is unfinished. */ comingSoon?: boolean }[] = [
  {
    id: 'bershka', company: 'Bershka', logo: '/images/bershka-icon.jpg',
    title: 'Rethinking self‑checkout at Bershka.',
    description: 'An independent redesign of item review, account choices and the steps after payment.',
    image: '/images/bershka-checkout-cover.webp', mobileImage: '/images/bershka-checkout-cover-mobile.webp',
  },
  {
    id: 'sheer', company: 'Sheer', logo: '/images/sheer-icon.jpeg',
    title: 'Getting started with Sheer.',
    description: 'Onboarding for an influencer marketing platform, in two iterations.',
    image: '/images/sheer-red-couch.webp', mobileImage: '/images/sheer-mobile.png', comingSoon: true,
  },
  {
    id: 'grundfos', company: 'Grundfos', logo: '/images/grundfos-icon.png',
    title: 'From print to PowerApp.',
    description: 'Connecting a familiar printed programme with the details that keep changing.',
    image: '/images/reel/grundfos-guide.webp', mobileImage: '/images/grundfos-mobile.webp',
  },
];
