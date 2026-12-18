'use client';

import { motion } from 'framer-motion';

/** Fades content up once it scrolls into view. */
export default function Reveal({ as = 'div', delay = 0, y = 18, className, children, ...rest }) {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
