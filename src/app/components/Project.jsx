import { ArrowUpRight, Github } from 'lucide-react';
import { profile, projects } from '../data/profile';
import BrowserFrame from './BrowserFrame';
import Reveal from './Reveal';
import { ButtonLink, Em, SectionHeading } from './ui';

export function ProjectCase({ project, reverse = false, detailed = false }) {
  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
    >
      <Reveal className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-mute">
          <span className="text-accent">{project.index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-line-2" />
          <span>{project.kind}</span>
        </p>
        <h3
          id={`${project.slug}-title`}
          className="mt-5 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink"
        >
          {project.title}
        </h3>
        <p className="mt-5 text-lg leading-relaxed text-ink-2">{project.summary}</p>

        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
          {project.outcomes.map((o) => (
            <div key={o.label} className="flex flex-col-reverse justify-end bg-card p-4 md:p-5">
              <dt className="mt-1.5 text-sm leading-snug text-mute">{o.label}</dt>
              <dd className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                {o.value}
              </dd>
            </div>
          ))}
        </dl>

        {detailed ? (
          <ul className="mt-8 space-y-3">
            {project.built.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
                <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-[1px] bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        <p className="mt-7 font-mono text-xs leading-relaxed text-mute">
          {project.stack.join('  ·  ')}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={project.live} external>
            View live
          </ButtonLink>
          {project.code ? (
            <ButtonLink href={project.code} external variant="secondary" icon={Github} arrow={false}>
              Source
            </ButtonLink>
          ) : null}
        </div>
      </Reveal>

      <Reveal delay={0.1} className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
        <BrowserFrame
          href={project.live}
          urlLabel={project.liveLabel}
          image={project.image}
          title={project.title}
        />
      </Reveal>
    </article>
  );
}

export function ProjectList({ detailed = false }) {
  return (
    <div className="flex flex-col gap-24 md:gap-32">
      {projects.map((project, i) => (
        <ProjectCase key={project.slug} project={project} reverse={i % 2 === 1} detailed={detailed} />
      ))}
    </div>
  );
}

export function GithubRow() {
  return (
    <Reveal>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col gap-4 border-y border-line py-8 transition-colors hover:border-ink sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-full border border-line bg-card transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
            <Github aria-hidden="true" className="size-5" />
          </span>
          <span>
            <span className="block font-display text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl">
              More experiments on GitHub
            </span>
            <span className="font-mono text-xs text-mute">{profile.githubLabel}</span>
          </span>
        </span>
        <span className="inline-flex items-center gap-2 text-[15px] font-medium text-ink">
          Browse repositories
          <ArrowUpRight
            aria-hidden="true"
            className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          id="work-title"
          index="01"
          label="Selected work"
          title={
            <>
              Shipped, live <Em>and</Em> measured.
            </>
          }
          intro="Three products real people use, each with the numbers to back it up."
          action={
            <ButtonLink href="/projects" variant="secondary">
              All project details
            </ButtonLink>
          }
        />

        <div className="mt-20 md:mt-24">
          <ProjectList />
        </div>

        <div className="mt-24 md:mt-28">
          <GithubRow />
        </div>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-ink p-8 text-paper md:flex-row md:items-center md:p-10">
          <p className="max-w-xl font-display text-2xl font-medium leading-snug tracking-[-0.02em] md:text-3xl">
            Want the architecture behind these? I&apos;m happy to walk you through it on a call.
          </p>
          <ButtonLink href="/contact" variant="invert" size="lg" className="shrink-0">
            Let&apos;s talk
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
