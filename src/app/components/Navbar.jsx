'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { LiveDot } from './ui';

const links = [
  { label: 'Work', href: '/#work', section: 'work' },
  { label: 'Experience', href: '/#experience', section: 'experience' },
  { label: 'Stack', href: '/#stack', section: 'stack' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
];

function useActiveSection(enabled) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const ids = links.filter((l) => l.section).map((l) => l.section);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

export function Brand({ onClick }) {
  return (
    <Link href="/" onClick={onClick} className="group flex items-center gap-3" aria-label={`${profile.name}, home`}>
      <span
        aria-hidden="true"
        className="relative grid size-9 place-items-center rounded-[10px] bg-ink font-display text-lg font-bold text-paper transition-transform duration-300 group-hover:-rotate-6"
      >
        A
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-paper bg-accent" />
      </span>
      <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
        {profile.name}
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(pathname === '/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (link) =>
    link.section ? active === link.section : pathname === link.href;

  const close = () => setOpen(false);

  return (
    <header
      className={`no-print sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? 'border-b border-line bg-paper/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <div className="flex items-center gap-4">
          <Brand onClick={close} />
          <span className="hidden items-center gap-2 rounded-full border border-line bg-card/70 px-2.5 py-1 font-mono text-[11px] text-live-ink xl:inline-flex">
            <LiveDot /> Available
          </span>
        </div>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                aria-current={isActive(link) ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-[15px] transition-colors ${
                  isActive(link) ? 'text-ink' : 'text-mute hover:text-ink'
                }`}
              >
                {link.label}
                {isActive(link) ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3.5 -bottom-0.5 h-px bg-ink"
                    transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                  />
                ) : null}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="group/btn hidden h-11 items-center gap-2 rounded-full bg-ink pl-5 pr-1.5 text-[15px] font-medium text-paper transition-colors hover:bg-accent sm:inline-flex"
          >
            Let&apos;s talk
            <span className="grid size-8 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover/btn:translate-x-0.5">
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-ink lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-paper lg:hidden"
          >
            <div className="shell flex min-h-full flex-col justify-between gap-10 py-8">
              <ul className="flex flex-col">
                {links.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-line"
                  >
                    <Link
                      href={link.href}
                      onClick={close}
                      className="flex items-baseline justify-between py-4 font-display text-4xl font-semibold tracking-[-0.03em] text-ink"
                    >
                      {link.label}
                      <span className="font-mono text-xs font-normal tracking-normal text-mute">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 pb-6">
                <p className="flex items-center gap-2 font-mono text-xs text-live-ink">
                  <LiveDot /> Open to full-stack &amp; backend roles
                </p>
                <Link
                  href="/contact"
                  onClick={close}
                  className="flex h-14 items-center justify-between rounded-full bg-ink pl-6 pr-2 text-base font-medium text-paper"
                >
                  Let&apos;s talk
                  <span className="grid size-10 place-items-center rounded-full bg-white/15">
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </Link>
                <a
                  href={profile.resumePdf}
                  download={profile.resumeDownloadName}
                  className="flex h-14 items-center justify-center rounded-full border border-line-2 bg-card text-base font-medium text-ink"
                >
                  Download resume (PDF)
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
