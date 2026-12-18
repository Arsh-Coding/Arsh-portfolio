'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { Brand } from './Navbar';

const siteLinks = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

const elsewhere = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Email', href: `mailto:${profile.email}` },
];

function LocalTime() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: profile.timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time ?? '--:--'}
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="no-print border-t border-line">
      <div className="shell grid grid-cols-1 gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Brand />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-2">
            Full-stack engineer building reliable backends for products people pay with,
            ride with and message on.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">Site</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {siteLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="link-u text-ink-2 hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {elsewhere.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="link-u inline-flex items-center gap-1 text-ink-2 hover:text-ink"
                  >
                    {l.label}
                    {l.href.startsWith('http') ? (
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="md:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
            Local time
          </p>
          <p className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-ink">
            <LocalTime />
          </p>
          <p className="mt-1 text-sm text-mute">Mohali, India · IST (UTC+5:30)</p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-3 py-5 font-mono text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name} · Built with Next.js
          </p>
          <a href="#main" className="inline-flex items-center gap-1.5 hover:text-ink">
            Back to top <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
