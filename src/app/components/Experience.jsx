import { Download, FileText } from 'lucide-react';
import { education, experience, profile } from '../data/profile';
import Reveal from './Reveal';
import { ButtonLink, Em, LiveDot, Rich, SectionHeading } from './ui';

function Role({ job, full }) {
  return (
    <Reveal
      as="li"
      className="grid grid-cols-1 gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-12"
    >
      <div className="md:col-span-4 lg:col-span-3">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-mute">
          {job.current ? <LiveDot /> : null}
          {job.period}
        </p>
        <p className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
          {job.company}
        </p>
        <p className="mt-1 text-sm text-mute">{job.location}</p>
      </div>

      <div className="md:col-span-8 lg:col-span-9">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
            {job.role}
          </h3>
          {job.badge ? (
            <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent-2">
              {job.badge}
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-[15px] text-mute">{job.summary}</p>

        <ul className="mt-6 grid gap-x-10 gap-y-4 lg:grid-cols-2">
          {[...job.highlights, ...(full ? job.extra : [])].map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-[1px] bg-accent" />
              <span>
                <Rich text={item} />
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-6 font-mono text-xs text-mute">{job.stack.join('  ·  ')}</p>
      </div>
    </Reveal>
  );
}

export default function Experience({ full = false }) {
  const schools = full ? education : education.slice(0, 1);

  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          id="experience-title"
          index="02"
          label="Experience"
          title={
            <>
              Trainee to full-time <Em>in six months.</Em>
            </>
          }
          intro="1.5+ years building Node.js and MERN systems, from client products at SDNA Tech to ride-hailing infrastructure at JungleWorks."
        />

        <ol className="mt-16 border-b border-line md:mt-20">
          {experience.map((job) => (
            <Role key={job.company} job={job} full={full} />
          ))}

          {schools.map((school) => (
            <Reveal
              as="li"
              key={school.school}
              className="grid grid-cols-1 gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-10"
            >
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-mute md:col-span-4 lg:col-span-3">
                {school.period}
              </p>
              <div className="flex flex-col gap-1 md:col-span-8 md:flex-row md:items-baseline md:justify-between lg:col-span-9">
                <p className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                  {school.degree}
                </p>
                <p className="text-[15px] text-mute">
                  {school.school}
                  {school.location ? `, ${school.location}` : ''}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-ink-2">
            The full history, skills and education are on my resume.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/resume" variant="secondary" icon={FileText} arrow={false}>
              View resume
            </ButtonLink>
            <ButtonLink
              href={profile.resumePdf}
              download={profile.resumeDownloadName}
              icon={Download}
              arrow={false}
            >
              Download PDF
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
