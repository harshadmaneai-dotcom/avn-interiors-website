import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuickContact from '@/components/QuickContact';
import Reveal from '@/components/Reveal';
import { site } from '@/content/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: 'AVN Interiors — Interior Designers in Mumbai | Residential, Commercial & Workplace',
    template: '%s | AVN Interiors',
  },
  description:
    'AVN Interiors is a Mumbai interior design studio founded in 2011 by Aditi Vora Nair. Residential, commercial and workplace interiors across Mumbai. Best of Houzz 2019.',
  icons: {
    icon: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400&family=Inter:wght@200;300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <QuickContact />
        <Reveal />
      </body>
    </html>
  );
}
