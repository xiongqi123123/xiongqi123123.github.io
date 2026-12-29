'use client';

import { useEffect, type ReactNode } from 'react';
import { useAnimate, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { HandLine } from './drawn';

/* The bear (熊) that runs through the site: one pen, one outline, several poses. */

export const pen = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

/** Head only, meant to look over the edge of something that hides its lower part. Blinks now and then. */
export function BearHead({ className }: { className?: string }) {
  const [scope, animate] = useAnimate<SVGSVGElement>();
  const still = useReducedMotion();

  useEffect(() => {
    if (still) return;
    let timer: ReturnType<typeof setTimeout>;
    const blink = () => {
      timer = setTimeout(() => {
        animate('[data-eye]', { ry: [5, 0.8, 5] }, { duration: 0.24 });
        blink();
      }, 3000 + Math.random() * 4000);
    };
    blink();
    return () => clearTimeout(timer);
  }, [animate, still]);

  return (
    <svg ref={scope} viewBox="0 0 200 140" strokeWidth="4" className={className} {...pen}>
      <path
        d="M27 139C23 110 28 84 43 66C30 57 26 37 37 25C49 13 69 18 76 34C91 29.4 109 29 124.6 33.4C131 17.6 151 12.4 163.4 24C175 35.6 171.6 56 159 65.6C174 84 178.4 110 174 139"
        fill="var(--background)"
      />
      <path d="M47.6 50.4C42.4 44 43 36 49 32.6C55 29.6 61.4 32.4 64 38.6M152.6 50C157.6 44.4 157.6 36.4 151.6 32.6C146 29.4 139.6 32 136.6 38" />
      <ellipse data-eye="" cx="72" cy="78" rx="5" ry="5" fill="currentColor" stroke="none" />
      <ellipse data-eye="" cx="129" cy="78" rx="5" ry="5" fill="currentColor" stroke="none" />
      <path
        d="M91 85.6C94 81.6 107.6 81.4 110.6 85.4C112.6 89 105 96 101 96C97 96 89 89.4 91 85.6Z"
        fill="currentColor"
      />
      <path d="M101 96C101.2 100 101 102 100.6 104.4" />
    </svg>
  );
}

/** The two paws that hold on to the edge, drawn in front of it. */
export function BearPaws({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 44" strokeWidth="4" className={className} {...pen} fill="var(--background)">
      <path d="M19 12C20 3.6 30 2 38 2.4C47 2.6 56 5 56.6 13C57.4 24 50 31.6 38 31.8C26 32 17.6 23.6 19 12Z" />
      <path d="M31.4 31C31 27 31 24.6 31.6 22M43.8 31C44.2 27 44 24.6 43.4 22" />
      <path d="M144.6 13C145.6 4.4 155 2.4 163.4 2.2C172.4 2.4 181.4 4.6 182 12.6C182.8 24 175 31.4 163.4 31.8C151.4 32 143.4 24 144.6 13Z" />
      <path d="M157 31C156.6 27 156.6 24.6 157.2 22M169.4 30.8C169.8 27 169.6 24.6 169 22" />
    </svg>
  );
}

/** Holding up a page with nothing on it: for whatever is missing. Its head sticks out above the box. */
export function BearSheet({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <div aria-hidden="true" className={cn('relative', className)}>
      <BearHead className="absolute top-[-32.7%] left-[18.3%] w-[63.4%]" />
      <div className="relative flex aspect-square flex-col justify-center gap-[9%] rounded-[26px_18px_30px_16px/18px_30px_16px_26px] border-2 border-primary bg-background px-[14%] text-neutral-300">
        <HandLine className="w-full" />
        <HandLine className="w-full" />
        <HandLine className="w-full" />
        <HandLine className="w-1/2" />
      </div>
      <BearPaws className="absolute top-[-4.3%] left-[18.3%] w-[63.4%]" />
      {children}
    </div>
  );
}

/** The whole face, small: thicker strokes so it holds at icon size. */
export function BearMark({ className }: { className?: string }) {
  return (
    <svg viewBox="20 6 162 136" strokeWidth="11" className={className} {...pen}>
      <path
        d="M43 66C30 57 26 37 37 25C49 13 69 18 76 34C91 29.4 109 29 124.6 33.4C131 17.6 151 12.4 163.4 24C175 35.6 171.6 56 159 65.6C180 92 166 134 101 134C36 134 22 92 43 66Z"
        fill="var(--clay-soft)"
      />
      <circle cx="74" cy="80" r="8" fill="currentColor" stroke="none" />
      <circle cx="128" cy="80" r="8" fill="currentColor" stroke="none" />
      <path d="M92 98C96 94 106 94 110 98C110 103 104 107 101 107C98 107 92 103 92 98Z" fill="currentColor" />
    </svg>
  );
}

/** Out for a drive. The wheels touch the bottom of the box. */
export function BearCar({ className }: { className?: string }) {
  return (
    <svg viewBox="10 6 172 100.5" strokeWidth="3" className={className} {...pen}>
      <path
        d="M70 62C66 48 67 36 74 28C68 23 68 14 74 10.4C80 7 86.6 10 88.6 16.4C95 14.4 102 14.4 108.4 16.6C110.6 10 117.4 7.4 123 11C129 15 128.4 23.6 122.6 28.4C129.6 37 130.6 48 127 62"
        fill="var(--background)"
      />
      <circle cx="87" cy="37" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="110.6" cy="37" r="2.6" fill="currentColor" stroke="none" />
      <path
        d="M95.4 41.6C97 39.8 101.4 39.8 102.8 41.6C103.4 43.6 100.6 46.2 99.2 46.2C97.6 46.2 94.8 43.6 95.4 41.6Z"
        fill="currentColor"
        strokeWidth="1.5"
      />
      <path d="M99.2 46.6C98.6 51 93.6 51.6 91.6 49M99.2 46.6C99.8 51 104.8 51.4 106.8 48.6" strokeWidth="2.4" />
      <path
        d="M14 88C10 74 13 62 25 60C48 57.4 128 57 146 58.6C164 60.4 177 68 178.6 79C179.4 85 178 88.6 174 89.4C130 91 60 90.6 20 90.4C16.6 90.2 14.8 90 14 88Z"
        fill="var(--clay-soft)"
      />
      <path d="M147 58.4C142 48 138.6 41 134.6 36.4M176.4 73.6C171.6 72.6 168.6 74 168.4 77.4M36 71.4C52 70.4 66 70.6 80 71" />
      <path
        d="M35 90C35 80 42.6 74.8 50.6 75C59.4 75.4 66 82 65.6 90.6C65 99.4 58 105.4 49.8 105C41.4 104.6 34.8 98.6 35 90ZM126 90C126 80.4 133.4 75 141.6 75C150.4 75.2 157 82 156.6 90.4C156.2 99.4 149 105.2 140.8 105C132.4 104.6 125.8 98.6 126 90Z"
        fill="var(--background)"
      />
      <circle cx="50.4" cy="90" r="3" fill="currentColor" stroke="none" />
      <circle cx="141.4" cy="90" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** A patch of crayon colour behind a figure. */
export function CrayonBlob({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <filter id="crayon" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="warp" />
        <feDisplacementMap in="SourceGraphic" in2="warp" scale="5" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="0.8" seed="2" result="grain" />
        <feColorMatrix in="grain" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -0.9 1.2" result="holes" />
        <feComposite in="shape" in2="holes" operator="in" />
      </filter>
      <path
        d="M30 60C44 22 96 8 138 20C182 33 199 78 187 122C176 166 132 190 88 183C42 176 12 140 14 102C15 86 24 74 30 60Z"
        fill="var(--clay-soft)"
        filter="url(#crayon)"
      />
    </svg>
  );
}
