'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/* Everything here animates from `hidden` to `shown`, driven by the nearest ancestor
   that sets `initial="hidden" animate="shown"`. */

/** Blocks of a page rise in one after another. */
export const inTurn = { shown: { transition: { staggerChildren: 0.08 } } };
export const rise = { hidden: { opacity: 0, y: 8 }, shown: { opacity: 1, y: 0 } };

/** Revealed from start to end, as if drawn. */
const drawn = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  shown: { clipPath: 'inset(0 0% 0 0)' },
};

/** Links inside running text: ink words over a crayon line. */
export const inkLink =
  'text-primary underline decoration-clay-soft decoration-2 underline-offset-4 transition-colors hover:text-accent';

/** Serif labels. Songti has no medium weight: a hairline stroke brings small Chinese up to the Latin beside it. */
export const serif = (text = '') => cn('font-serif font-medium', /[\u4e00-\u9fff]/.test(text) && '[-webkit-text-stroke:0.35px]');

/** What a picture lies on: its white background multiplies into the paper; on a dark page it gets a slip of paper. */
export const slip = 'bg-background bg-(image:--paper) dark:overflow-hidden dark:rounded-lg dark:bg-primary';

/** A line ruled by hand. It stretches to its box without its stroke getting thicker, and ends
 * at the height it began, so several can be laid end to end. */
export function HandLine({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 100 6"
      preserveAspectRatio="none"
      aria-hidden="true"
      variants={drawn}
      transition={{ delay: 0.2, duration: 0.8 }}
      className={cn('h-1.5', className)}
    >
      <path
        d="M0 3C14 1.6 30 4.4 50 3S86 1.8 100 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </motion.svg>
  );
}

/** A title that runs on into a hand-ruled line, with an optional aside at its far end. `page` is the size for a whole page. */
export function Heading({ title, aside, page = false }: { title: string; aside?: ReactNode; page?: boolean }) {
  const Title = page ? 'h1' : 'h2';
  return (
    <div className={cn('flex items-center', page ? 'gap-6' : 'gap-4')}>
      <Title className={cn('font-serif font-medium', page ? 'text-4xl leading-tight tracking-[-0.01em] sm:text-5xl' : 'text-xl')}>{title}</Title>
      <HandLine className="min-w-6 flex-1" />
      {aside && <div className="shrink-0 text-sm">{aside}</div>}
    </div>
  );
}

/** A crayon stroke under the words. Inline, not inline-block: that would let Chinese break around it. */
export function Stroked({ children }: { children: ReactNode }) {
  return (
    <span className="relative isolate whitespace-nowrap">
      {children}
      <motion.svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -inset-x-[0.12em] bottom-[0.02em] -z-10 h-[0.28em] w-[calc(100%+0.24em)] text-clay-soft"
        variants={drawn}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <path
          d="M6 6C20 3 38 7 55 5S82 3 94 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>
    </span>
  );
}
