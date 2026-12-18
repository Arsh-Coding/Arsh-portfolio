import { Download } from 'lucide-react';
import { profile } from '../data/profile';
import Reveal from '../components/Reveal';
import { ButtonLink, Em, Eyebrow } from '../components/ui';

const facts = [
  { label: 'Based in', value: 'Mohali, Punjab, India' },
  { label: 'Currently', value: 'Associate Software Engineer, JungleWorks' },
  { label: 'Education', value: 'B.Tech CSE, Rayat Bahra University (2025)' },
  { label: 'Open to', value: 'Remote · Mohali · Relocation' },
];

export default function AboutIntro() {
  return (
    <section aria-labelledby="about-page-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="shell relative grid grid-cols-1 gap-14 pb-20 pt-12 md:pt-20 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <Eyebrow>About</Eyebrow>
          <h1
            id="about-page-title"
            className="mt-6 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink"
          >
            Full-stack engineer, <Em>backend</Em> at heart.
          </h1>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-2">
            <p>
              I&apos;m Arshpreet, a full-stack engineer based in Mohali, India. I joined JungleWorks
              as a trainee in July 2025 and was made a full-time Associate Software Engineer six
              months later.
            </p>
            <p>
              My day-to-day is the backend of white-label ride-hailing products: ride lifecycle,
              dynamic fares, automated payouts, and the Stripe and Square payment flows around them.
              I also build the async plumbing (push, SMS, scheduling, subscriptions) that has to keep
              working when a third-party API doesn&apos;t.
            </p>
            <p>
              Before that I was a MERN intern at SDNA Tech, shipping features across three
              client-facing products.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg">
              Let&apos;s talk
            </ButtonLink>
            <ButtonLink
              href={profile.resumePdf}
              download={profile.resumeDownloadName}
              variant="secondary"
              icon={Download}
              arrow={false}
              className="h-14 px-6"
            >
              Download resume
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5 lg:pt-20">
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {facts.map((f) => (
              <div key={f.label} className="bg-card p-5 md:p-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
                  {f.label}
                </dt>
                <dd className="mt-2 text-[15px] font-medium text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
