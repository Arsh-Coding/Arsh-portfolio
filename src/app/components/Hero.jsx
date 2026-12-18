'use client';

import { useRef, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { availability, profile } from '../data/profile';
import { ButtonLink, Em, LiveDot } from './ui';
import CopyEmail from './CopyEmail';
import Trace from './Trace';

// Entrance delay for the CSS `.rise` animation (see globals.css).
const delay = (s) => ({ '--d': `${s}s` });

export default function Hero() {
  const [run, setRun] = useState(0);
  const lastRun = useRef(0);

  // Hovering the pill replays the trace, at most once every 1.5 s.
  const replay = () => {
    const now = Date.now();
    if (now - lastRun.current < 1500) return;
    lastRun.current = now;
    setRun((n) => n + 1);
  };

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />

      <div className="shell relative grid grid-cols-1 items-center gap-14 pb-16 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-20">
        <div className="min-w-0 lg:col-span-7">
          <p
            style={delay(0)}
            className="rise inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 py-1.5 pl-3 pr-4 text-sm text-ink-2 shadow-[0_1px_2px_rgb(12_12_11/0.04)] backdrop-blur"
          >
            <LiveDot />
            <span>
              <span className="font-medium text-ink">{availability.headline}</span>
              <span className="hidden text-mute sm:inline"> · {profile.shortLocation} / Remote</span>
            </span>
          </p>

          <h1
            id="hero-title"
            style={delay(0.08)}
            className="rise mt-7 font-display text-[clamp(2.6rem,6.6vw,5.9rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink"
          >
            I build the <Em>systems</Em> behind the{' '}
            <span
              aria-hidden="true"
              onClick={replay}
              onMouseEnter={replay}
              className="halo relative mx-[0.04em] inline-flex -translate-y-[0.1em] cursor-pointer select-none items-center gap-[0.28em] rounded-full bg-accent px-[0.6em] py-[0.24em] align-middle font-sans text-[0.34em] font-medium leading-none tracking-normal text-white transition-transform duration-200 hover:scale-[1.04] active:scale-95"
            >
              Book now
              <ArrowRight className="size-[1.05em]" />
            </span>
            <span className="sr-only">“Book now”</span> button.
          </h1>

          <p
            style={delay(0.16)}
            className="rise mt-7 max-w-[36rem] text-lg leading-relaxed text-ink-2 md:text-xl md:leading-relaxed"
          >
            Full-stack engineer at <span className="font-medium text-ink">{profile.company}</span>. I
            build the Node.js microservices behind white-label ride-hailing apps (rides, fares,
            payouts and payments) plus the React front ends on top.
          </p>

          <div style={delay(0.24)} className="rise mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/contact" size="lg">
              Let&apos;s talk
            </ButtonLink>
            <ButtonLink
              href={profile.resumePdf}
              download={profile.resumeDownloadName}
              variant="secondary"
              size="md"
              icon={Download}
              className="h-14 px-6"
            >
              Download resume
            </ButtonLink>
          </div>

          <div
            style={delay(0.32)}
            className="rise mt-6 flex min-w-0 flex-wrap items-center gap-3 text-sm text-mute"
          >
            <span>Prefer email?</span>
            <CopyEmail />
          </div>
        </div>

        <div style={delay(0.3)} className="rise min-w-0 lg:col-span-5">
          <Trace run={run} onReplay={replay} />
        </div>
      </div>
    </section>
  );
}
