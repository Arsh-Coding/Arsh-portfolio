import Reveal from '../components/Reveal';
import { ButtonLink, Em, Eyebrow } from '../components/ui';

export default function ProjectsIntro() {
  return (
    <section aria-labelledby="projects-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <Reveal className="shell relative pb-20 pt-12 md:pb-28 md:pt-20">
        <Eyebrow>Projects</Eyebrow>
        <h1
          id="projects-title"
          className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,6.6vw,5.9rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink"
        >
          Work that&apos;s <Em>live</Em>, with the numbers to prove it.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl">
          A ride-hailing platform in production, a MERN job portal and a real-time chat app. Each
          one links to the live product.
        </p>
        <div className="mt-9">
          <ButtonLink href="/contact" size="lg">
            Discuss a role
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
