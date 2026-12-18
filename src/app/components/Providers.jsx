'use client';

import { MotionConfig } from 'framer-motion';

// Honour the visitor's reduced-motion setting for every framer-motion animation.
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
