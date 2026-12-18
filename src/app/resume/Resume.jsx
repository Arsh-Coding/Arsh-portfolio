import { profile, resume } from '../data/profile';

function Heading({ children }) {
  return (
    <h2 className="border-b border-ink pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
      {children}
    </h2>
  );
}

function Bullets({ items }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-2">
          <span aria-hidden="true" className="mt-[0.55em] size-1 shrink-0 rounded-full bg-ink" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** HTML version of the résumé; content mirrors the PDF via data/profile.js. */
export default function ResumeDocument() {
  return (
    <article className="print-sheet mx-auto max-w-[52rem] rounded-2xl border border-line bg-card px-6 py-10 shadow-[0_40px_80px_-50px_rgb(12_12_11/0.4)] sm:px-12 md:px-14 md:py-14">
      <header>
        <h1 className="font-display text-4xl font-semibold uppercase tracking-[-0.02em] text-ink md:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-[15px] font-medium text-ink-2">{profile.tagline}</p>
        <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-ink-2">
          <span>Mohali, Punjab</span>
          <span aria-hidden="true">|</span>
          <a href={profile.phoneHref}>{profile.phone}</a>
          <span aria-hidden="true">|</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <p className="mt-1 flex flex-wrap gap-x-3 text-[13px] text-accent">
          <a href="/">Portfolio</a>
          <span aria-hidden="true" className="text-ink-2">|</span>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <span aria-hidden="true" className="text-ink-2">|</span>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>
      </header>

      <section className="mt-8">
        <Heading>Professional summary</Heading>
        <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">{resume.summary}</p>
      </section>

      <section className="mt-7">
        <Heading>Technical skills</Heading>
        <dl className="mt-2 space-y-1">
          {resume.skills.map((s) => (
            <div key={s.label} className="text-[13.5px] leading-relaxed text-ink-2">
              <dt className="inline font-semibold text-ink">{s.label}: </dt>
              <dd className="inline">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-7">
        <Heading>Work experience</Heading>
        {resume.experience.map((job) => (
          <div key={job.company} className="mt-4">
            <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
              <h3 className="text-[15px] font-semibold text-ink">
                {job.role} — {job.company}
              </h3>
              <p className="font-mono text-xs text-mute">{job.period}</p>
            </div>
            <Bullets items={job.bullets} />
          </div>
        ))}
      </section>

      <section className="mt-7">
        <Heading>Projects</Heading>
        {resume.projects.map((p) => (
          <div key={p.name} className="mt-4">
            <h3 className="text-[15px] font-semibold text-ink">
              {p.name} —{' '}
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent"
              >
                Live Demo
              </a>
            </h3>
            <Bullets items={p.bullets} />
          </div>
        ))}
      </section>

      <section className="mt-7">
        <Heading>Education</Heading>
        <ul className="mt-2 space-y-1.5">
          {resume.education.map((e) => (
            <li
              key={e.school}
              className="flex flex-col justify-between gap-0.5 text-[13.5px] text-ink-2 sm:flex-row sm:items-baseline"
            >
              <span>
                <span className="font-semibold text-ink">{e.school}</span> — {e.degree}
              </span>
              <span className="font-mono text-xs text-mute">{e.period}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
