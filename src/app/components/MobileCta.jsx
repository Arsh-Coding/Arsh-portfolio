'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { profile } from '../data/profile';
import { LiveDot } from './ui';

/**
 * Bottom call-to-action bar for phones. Appears after the hero and hides
 * once the page's own contact section or the footer is on screen.
 */
export default function MobileCta() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const pastHero = window.scrollY > 560;
      const blockers = [document.getElementById('contact'), document.querySelector('footer')];
      const blocked = blockers.some((el) => {
        if (!el) return false;
        return el.getBoundingClientRect().top < window.innerHeight - 40;
      });
      setVisible(pastHero && !blocked);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  if (pathname === '/contact') return null;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="no-print fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 md:hidden"
        >
          <div className="flex items-center gap-2 rounded-full border border-line bg-card/95 p-1.5 shadow-[0_18px_40px_-18px_rgb(12_12_11/0.45)] backdrop-blur">
            <Link
              href="/contact"
              className="flex h-12 flex-1 items-center justify-between rounded-full bg-ink pl-5 pr-1.5 text-[15px] font-medium text-paper"
            >
              <span className="flex items-center gap-2.5">
                <LiveDot /> Let&apos;s talk
              </span>
              <span className="grid size-9 place-items-center rounded-full bg-white/15">
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
            <a
              href={profile.resumePdf}
              download={profile.resumeDownloadName}
              aria-label="Download resume (PDF)"
              className="grid size-12 place-items-center rounded-full border border-line bg-paper text-ink"
            >
              <Download aria-hidden="true" className="size-5" />
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
