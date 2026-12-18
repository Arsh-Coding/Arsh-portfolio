import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';
import Providers from './components/Providers';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileCta from './components/MobileCta';
import { profile } from './data/profile';

const display = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  display: 'swap',
});

const sans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const mono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

const serif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});

const description =
  'Full-stack engineer at JungleWorks building Node.js microservices for ride-hailing: payments (Stripe, Square), real-time systems and REST APIs. Open to full-stack and backend roles.';

export const metadata = {
  title: {
    default: `${profile.name} — Full-stack engineer (Node.js · React)`,
    template: `%s — ${profile.name}`,
  },
  description,
  applicationName: `${profile.name} portfolio`,
  authors: [{ name: profile.fullName }],
  keywords: [
    'Arshpreet Singh',
    'Arshpreet Singh Esher',
    'Full-stack engineer',
    'Backend engineer',
    'Node.js developer',
    'MERN stack',
    'Mohali',
  ],
  icons: { icon: '/A.svg' },
  openGraph: {
    title: `${profile.name} — Full-stack engineer`,
    description,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary',
    title: `${profile.name} — Full-stack engineer`,
    description,
  },
};

export const viewport = {
  themeColor: '#f5f4ef',
  colorScheme: 'light',
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  alternateName: profile.fullName,
  jobTitle: 'Full-stack Software Engineer',
  worksFor: { '@type': 'Organization', name: profile.company },
  address: { '@type': 'PostalAddress', addressLocality: 'Mohali', addressCountry: 'IN' },
  email: `mailto:${profile.email}`,
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a href="#main" className="skip-link no-print">
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <MobileCta />
        </Providers>
      </body>
    </html>
  );
}
