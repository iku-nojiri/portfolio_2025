import { motion } from 'motion/react';
import type { ReactNode } from 'react';

const pageMotion = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' as const },
  },
  exit: {
    opacity: 0,
    y: -30,
    transition: { duration: 0.2, ease: 'easeIn' as const },
  },
};

export const PageTransition = ({ children }: { children: ReactNode }) => {
  return <motion.div {...pageMotion}>{children}</motion.div>;
};
