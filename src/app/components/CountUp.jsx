'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

function formatValue(value, format) {
  const rounded = Math.round(value);
  return format === 'comma' ? rounded.toLocaleString('en-US') : String(rounded);
}

/** Counts up to `to` the first time it enters the viewport. */
export default function CountUp({ to, prefix = '', suffix = '', format }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || reduceMotion) return undefined;
    const controls = animate(0, to, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setValue,
    });
    return () => controls.stop();
  }, [inView, reduceMotion, to]);

  const finalText = `${prefix}${formatValue(to, format)}${suffix}`;

  return (
    <span ref={ref}>
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        {formatValue(value, format)}
        {suffix}
      </span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
}
