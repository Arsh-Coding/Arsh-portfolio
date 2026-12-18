import AboutIntro from './About';
import { Principles } from '../components/About';
import Experience from '../components/Experience';
import Stack from '../components/Stack';
import Contact from '../components/Contact';
import Reveal from '../components/Reveal';
import { Em, Eyebrow } from '../components/ui';

export const metadata = {
  title: 'About',
  description:
    'Arshpreet Singh is a full-stack engineer at JungleWorks in Mohali, building Node.js microservices, payment integrations and real-time systems.',
};

export default function AboutPage() {
  return (
    <>
      <AboutIntro />

      <section aria-labelledby="principles-title" className="border-t border-line py-24 md:py-32">
        <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>How I work</Eyebrow>
            <h2
              id="principles-title"
              className="mt-5 font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink"
            >
              Payments retry. Networks fail. <Em>Nobody should notice.</Em>
            </h2>
          </Reveal>
          <div className="lg:col-span-7">
            <Principles />
          </div>
        </div>
      </section>

      <Experience full />
      <Stack />
      <Contact />
    </>
  );
}
