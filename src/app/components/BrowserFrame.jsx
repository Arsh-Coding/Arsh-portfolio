'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Lock } from 'lucide-react';

/** Screenshot in a minimal browser chrome; the whole frame links to the live site. */
export default function BrowserFrame({ href, urlLabel, image, title }) {
  const labelRef = useRef(null);

  const onMove = (e) => {
    const el = labelRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    el.style.transform = `translate(${e.clientX - rect.left}px, ${e.clientY - rect.top}px) translate(-50%, -50%)`;
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={onMove}
      className="group/frame relative block overflow-hidden rounded-2xl border border-line bg-card shadow-[0_1px_0_rgb(12_12_11/0.04),0_40px_70px_-40px_rgb(12_12_11/0.35)] transition-shadow duration-500 hover:shadow-[0_1px_0_rgb(12_12_11/0.04),0_50px_90px_-40px_rgb(47_69_255/0.45)] md:cursor-none"
    >
      <span className="flex items-center gap-3 border-b border-line bg-paper-2/70 px-3 py-2.5 md:px-4">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-2" />
          <span className="size-2.5 rounded-full bg-line-2" />
          <span className="size-2.5 rounded-full bg-line-2" />
        </span>
        <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md border border-line bg-card px-3 py-1 font-mono text-[11px] text-mute">
          <Lock aria-hidden="true" className="size-3 shrink-0" />
          <span className="truncate">{urlLabel}</span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-mute transition-colors group-hover/frame:text-accent"
        />
      </span>

      <span className="block overflow-hidden bg-paper-2">
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          sizes="(min-width: 1280px) 720px, (min-width: 1024px) 56vw, 100vw"
          className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/frame:scale-[1.025]"
        />
      </span>

      <span
        ref={labelRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden size-24 place-items-center rounded-full bg-accent text-center text-[13px] font-medium leading-tight text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover/frame:opacity-100 md:grid"
        style={{ transform: 'translate(50%, 50%)' }}
      >
        Visit
        <br />
        live ↗
      </span>
      <span className="sr-only">Open {title} live site (opens in a new tab)</span>
    </a>
  );
}
