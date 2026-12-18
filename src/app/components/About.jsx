import { principles } from '../data/profile';
import Reveal from './Reveal';
import { ButtonLink, Em, Eyebrow } from './ui';

export function Principles() {
  return (
    <ol className="border-b border-line">
      {principles.map((p, i) => (
        <Reveal
          as="li"
          key={p.title}
          delay={i * 0.06}
          className="grid gap-3 border-t border-line py-8 sm:grid-cols-[4rem_1fr] sm:gap-6"
        >
          <span className="font-mono text-sm text-accent">0{i + 1}</span>
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink md:text-[1.75rem]">
              {p.title}
            </h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-2">{p.body}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-24 md:py-32">
      <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Eyebrow index="04">About</Eyebrow>
          <h2
            id="about-title"
            className="mt-5 font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink"
          >
            Payments retry. Networks fail. <Em>Nobody should notice.</Em>
          </h2>
          <p className="mt-7 text-lg leading-relaxed text-ink-2">
            I&apos;m Arshpreet, a full-stack engineer in Mohali, India. Most of my work sits where
            bugs are expensive: money moving, drivers being matched, messages that have to arrive. I
            joined JungleWorks as a trainee and went full-time in six months.
          </p>
          <div className="mt-9">
            <ButtonLink href="/about" variant="secondary">
              More about me
            </ButtonLink>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-2">
          <Principles />
        </div>
      </div>
    </section>
  );
}
