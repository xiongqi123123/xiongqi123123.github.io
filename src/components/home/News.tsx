'use client';

import { motion } from 'framer-motion';
import { useMessages } from '@/lib/i18n/useMessages';
import { Heading, rise } from '@/components/ui/drawn';
import { cn } from '@/lib/utils';

export interface NewsItem {
    date: string;
    content: string;
}

interface NewsProps {
    items: NewsItem[];
    title?: string;
}

/** A timeline: dates, a hand-drawn rail with one mark per event, and what happened. */
export default function News({ items, title }: NewsProps) {
    const messages = useMessages();

    return (
        <motion.section variants={rise} className="min-w-0">
            <Heading title={title || messages.home.news} />
            <ul className="mt-3 grid grid-cols-[auto_0.75rem_1fr] gap-x-3">
                {items.map((item, i) => (
                    <li key={i} className="col-span-full grid grid-cols-subgrid text-sm leading-6">
                        {/* A month is shown once; repeats stay in place for screen readers. */}
                        <time className={cn('py-2 text-neutral-500 tabular-nums', item.date === items[i - 1]?.date && 'opacity-0')}>
                            {item.date}
                        </time>
                        <span aria-hidden="true" className="relative">
                            <svg
                                viewBox="0 0 10 100"
                                preserveAspectRatio="none"
                                className={cn('absolute inset-0 size-full text-neutral-300', i % 2 === 1 && '-scale-x-100')}
                            >
                                <path
                                    d="M5 0C3 30 7 68 5 100"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    vectorEffect="non-scaling-stroke"
                                />
                            </svg>
                            <span
                                className={cn(
                                    'absolute top-4 left-1/2 size-2 -translate-x-1/2 rounded-full ring-4 ring-background',
                                    i === 0 ? 'bg-accent' : 'bg-neutral-400'
                                )}
                            />
                        </span>
                        <p className="py-2 text-pretty text-neutral-700">{item.content}</p>
                    </li>
                ))}
            </ul>
        </motion.section>
    );
}
