export type CaseId = 'bershka' | 'sheer' | 'grundfos';

export const projects: { id: CaseId; company: string; logo: string; title: string; description: string; image: string; mobileImage?: string }[] = [
  {
    id: 'bershka', company: 'Bershka', logo: '/images/bershka-icon.jpg',
    title: 'Rethinking self-checkout at Bershka.',
    description: 'An independent redesign of item review, account choices and the steps after payment.',
    image: '/images/bershka-checkout-cover.webp', mobileImage: '/images/bershka-checkout-cover-mobile.webp',
  },
  {
    id: 'sheer', company: 'Sheer', logo: '/images/sheer-icon.jpeg',
    title: 'Getting started with Sheer.',
    description: 'Two iterations of onboarding, and a rethink of how creators are represented.',
    image: '/images/sheer-red-couch.webp',
  },
  {
    id: 'grundfos', company: 'Grundfos', logo: '/images/grundfos-icon.png',
    title: 'From print to PowerApp.',
    description: 'Connecting a familiar printed programme with the details that keep changing.',
    image: '/images/reel/grundfos-guide.webp',
  },
];
