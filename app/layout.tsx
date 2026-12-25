import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider, themeScript } from '@/components/site/theme';

export const metadata: Metadata = {
  metadataBase: new URL('https://itspaulbader.xyz'),
  title: 'Paul Bader — Product & Brand Designer',
  description: 'Selected product and brand work by Copenhagen-based designer Paul Bader.',
  openGraph: {
    type: 'website',
    siteName: 'Paul Bader',
    title: 'Paul Bader — Product & Brand Designer',
    description: 'Product, UX/UI and brand design by Paul Bader, Copenhagen.',
    locale: 'en_GB',
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=pb', sizes: '48x48' },
      { url: '/favicon.svg?v=pb', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: '/apple-touch-icon.png?v=pb',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }}/></head>
    <body id="top"><ThemeProvider>{children}</ThemeProvider></body>
  </html>;
}
