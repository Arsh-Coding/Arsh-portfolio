import { ArrowUpRight, Download } from 'lucide-react';
import { availability, profile } from '../data/profile';
import CopyEmail from './CopyEmail';
import Reveal from './Reveal';
import { ButtonLink, Em, Eyebrow } from './ui';

/** Full-bleed closing call to action used at the end of every content page. */
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-accent text-white"
    >
      <div aria-hidden="true" className="bg-grid-invert pointer-events-none absolute inset-0" />

      <div className="shell relative py-24 md:py-32">
        <Reveal>
          <Eyebrow index="05" tone="invert">
            Contact
          </Eyebrow>
          <h2
            id="contact-title"
            className="mt-6 font-display text-[clamp(3.2rem,10vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.05em]"
          >
            Hiring? <Em>Let&apos;s talk.</Em>
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
            I&apos;m open to backend and full-stack roles, especially high-scale systems, payments
            and real-time infrastructure. Send a note and it lands straight in my inbox.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="/contact" variant="invert" size="lg">
            Send a message
          </ButtonLink>
          <ButtonLink
            href={profile.resumePdf}
            download={profile.resumeDownloadName}
            variant="outlineInvert"
            icon={Download}
            arrow={false}
            className="h-14 px-6"
          >
            Resume (PDF)
          </ButtonLink>
          <ButtonLink
            href={profile.linkedin}
            external
            variant="outlineInvert"
            className="h-14 px-6"
          >
            LinkedIn
          </ButtonLink>
        </Reveal>

        <Reveal delay={0.12} className="mt-12 border-t border-white/25 pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/90">
            Or copy my email
          </p>
          <div className="mt-4">
            <CopyEmail tone="invert" size="xl" />
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/25 bg-white/25 sm:grid-cols-2 lg:grid-cols-4">
            {availability.facts.map((f) => (
              <div key={f.label} className="bg-accent p-5 md:p-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/90">
                  {f.label}
                </dt>
                <dd className="mt-2 text-[15px] font-medium leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/90">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-u inline-flex items-center gap-1"
            >
              {profile.githubLabel} <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
            <a href={profile.phoneHref} className="link-u">
              {profile.phone}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
