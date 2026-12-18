import { Download } from 'lucide-react';
import { profile, skills } from '../data/profile';
import Reveal from './Reveal';
import { Em, SectionHeading } from './ui';

export default function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          id="stack-title"
          index="03"
          label="Stack"
          title={
            <>
              Backend first, <Em>fluent</Em> across the stack.
            </>
          }
          intro="What I use in production today: services, data, payments, deployment, and the front ends on top."
        />

        <Reveal className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
          {skills.map((s, i) => (
            <div key={s.group} className="group bg-card p-6 transition-colors hover:bg-paper md:p-7">
              <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
                {s.group}
                <span className="text-faint">{String(i + 1).padStart(2, '0')}</span>
              </p>
              <ul className="mt-5 space-y-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="text-[15px] text-ink-2 transition-colors group-hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <a
            href={profile.resumePdf}
            download={profile.resumeDownloadName}
            className="group/cta flex flex-col justify-between gap-8 bg-ink p-6 text-paper transition-colors hover:bg-accent md:p-7"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
              Full resume
            </span>
            <span className="flex items-end justify-between gap-4">
              <span className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em]">
                Everything on one page, as a PDF.
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover/cta:translate-y-0.5">
                <Download aria-hidden="true" className="size-5" />
              </span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
