'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

// Seconds the playhead takes to cross the full track.
const TRACK_SECONDS = 2.4;

// Positions are % of the track. The root span keeps a ghost "before" bar at
// 100% so the ~30% latency reduction from the résumé is visible.
const spans = [
  { name: 'POST /v1/rides', depth: 0, start: 0, end: 70, ghost: 100 },
  { name: 'auth.verify', depth: 1, start: 1, end: 7 },
  { name: 'ride.create', depth: 1, start: 7, end: 61 },
  { name: 'fare.compute', depth: 2, start: 9, end: 23 },
  { name: 'payment.charge', depth: 2, start: 23, end: 45, tag: 'idempotent' },
  { name: 'driver.match', depth: 2, start: 45, end: 59 },
  { name: 'notify.push', depth: 1, start: 61, end: 67, tail: 96, tag: 'async' },
];

const barTone = ['bg-ink', 'bg-accent', 'bg-accent-3'];

function Row({ span, reduce }) {
  const delay = (span.start / 100) * TRACK_SECONDS;
  const duration = Math.max(((span.end - span.start) / 100) * TRACK_SECONDS, 0.14);
  const appear = reduce ? { duration: 0 } : { delay, duration, ease: 'linear' };

  return (
    <li className="grid grid-cols-[minmax(0,40%)_1fr] items-center gap-3 py-[7px]">
      <span
        className="flex min-w-0 items-center gap-1.5 font-mono text-[11.5px] text-ink-2"
        style={{ paddingLeft: `${span.depth * 12}px` }}
      >
        {span.depth > 0 ? (
          <span aria-hidden="true" className="text-faint">
            └
          </span>
        ) : null}
        <span className={`truncate ${span.depth === 0 ? 'font-medium text-ink' : ''}`}>
          {span.name}
        </span>
      </span>

      <span className="relative h-3">
        {span.ghost ? (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 0.5 }}
            className="absolute inset-y-0 left-0 rounded-[3px] border border-dashed border-line-2"
            style={{ width: `${span.ghost}%` }}
          />
        ) : null}

        {span.tail ? (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduce ? { duration: 0 } : { delay: delay + duration, duration: 0.5 }}
            className="absolute top-1/2 h-0 -translate-y-1/2 border-t border-dashed border-accent-3"
            style={{ left: `${span.end}%`, width: `${span.tail - span.end}%` }}
          />
        ) : null}

        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={appear}
          className={`absolute inset-y-0 rounded-[3px] ${barTone[span.depth]}`}
          style={{
            left: `${span.start}%`,
            width: `${span.end - span.start}%`,
            originX: 0,
          }}
        />

        {span.ghost ? (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduce ? { duration: 0 } : { delay: delay + duration, duration: 0.4 }}
            className="absolute inset-y-0 flex items-center justify-center font-mono text-[10.5px] font-semibold text-accent"
            style={{ left: `${span.end}%`, width: `${span.ghost - span.end}%` }}
          >
            −30%
          </motion.span>
        ) : null}

        {span.tag ? (
          <motion.span
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduce ? { duration: 0 } : { delay: delay + duration, duration: 0.35 }}
            className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-1.5 py-px font-mono text-[9.5px] leading-[14px] ${
              span.tag === 'async' ? 'bg-paper-2 text-ink-2' : 'bg-accent-soft text-accent-2'
            }`}
            style={
              span.end > 55
                ? { right: `${100 - (span.tail ?? span.end)}%`, marginRight: '2px' }
                : { left: `calc(${span.end}% + 6px)` }
            }
          >
            {span.tag}
          </motion.span>
        ) : null}
      </span>
    </li>
  );
}

/**
 * Illustrative distributed trace of a ride booking: gateway → auth → ride
 * service (fare, idempotent payment, dispatch) → async notification.
 * `run` changes replay the animation.
 */
export default function Trace({ run = 0, onReplay }) {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setDone(true);
      return undefined;
    }
    setDone(false);
    const id = setTimeout(() => setDone(true), TRACK_SECONDS * 0.7 * 1000);
    return () => clearTimeout(id);
  }, [run, reduce]);

  return (
    <figure className="relative overflow-hidden rounded-2xl border border-line bg-card shadow-[0_1px_0_rgb(12_12_11/0.04),0_30px_60px_-30px_rgb(12_12_11/0.28)]">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5 font-mono text-[11px]">
          <span className="rounded-md bg-ink px-1.5 py-0.5 font-semibold tracking-[0.08em] text-paper">
            TRACE
          </span>
          <span className="truncate text-ink-2">book-ride · ride-hailing API</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[11px] transition-colors duration-300 ${
              done ? 'bg-live/10 text-live-ink' : 'bg-paper-2 text-mute'
            }`}
            aria-live="polite"
          >
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${done ? 'bg-live' : 'bg-faint motion-safe:animate-pulse'}`}
            />
            {done ? '201 Created' : 'in flight…'}
          </span>
          <button
            type="button"
            onClick={onReplay}
            aria-label="Replay trace animation"
            title="Replay"
            className="grid size-7 place-items-center rounded-full border border-line text-mute transition-colors hover:border-ink hover:text-ink"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
          </button>
        </div>
      </div>

      <div className="relative px-4 pb-3 pt-4">
        {/* time axis */}
        <div
          aria-hidden="true"
          className="grid grid-cols-[minmax(0,40%)_1fr] gap-3 pb-1 font-mono text-[10px] text-faint"
        >
          <span>span</span>
          <span className="relative flex justify-between">
            <span>0</span>
            <span>t →</span>
          </span>
        </div>

        <div className="relative">
          {/* grid ticks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 grid w-[calc(60%-0.75rem)] grid-cols-4"
          >
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="border-l border-dashed border-line" />
            ))}
          </div>

          <ol key={run} className="relative">
            {spans.map((span) => (
              <Row key={span.name} span={span} reduce={reduce} />
            ))}
          </ol>

          {!reduce ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-[calc(60%-0.75rem)]"
            >
              <motion.span
                key={run}
                initial={{ left: '0%', opacity: 1 }}
                animate={{ left: '100%', opacity: [1, 1, 0] }}
                transition={{ duration: TRACK_SECONDS, ease: 'linear', times: [0, 0.92, 1] }}
                className="absolute inset-y-0 w-px bg-accent"
              >
                <span className="absolute -left-[3px] -top-1 size-[7px] rounded-full bg-accent" />
              </motion.span>
            </div>
          ) : null}
        </div>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line bg-paper/60 px-4 py-3 text-[11.5px] text-mute">
        <span className="flex items-center gap-3 font-mono">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-3 rounded-[2px] bg-ink" /> now
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-3 rounded-[2px] border border-dashed border-line-2" />{' '}
            before
          </span>
        </span>
        <span>Illustrative trace of the booking flow I work on.</span>
      </figcaption>
    </figure>
  );
}
