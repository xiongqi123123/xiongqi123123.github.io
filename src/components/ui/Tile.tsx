import type { ReactNode } from 'react';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import type { CardItem } from '@/types/page';
import { cn } from '@/lib/utils';
import { HandLine, slip } from './drawn';

/** Tiles share their rows, so pictures, titles, texts and feet line up across. The gap below is each tile's own. */
export const tiles = '-mb-12 grid gap-x-14';

const frames = {
    logo: ['h-14', 'dark:p-2', 'h-14 dark:h-10'],
    // A touch taller than A4 on its side: a wide sheet fills the column edge to edge, an upright one stands in the middle.
    sheet: ['@container aspect-[7/5] justify-center', '', 'max-h-[calc(100cqw*5/7)]'],
};

/** A picture standing on a common line, a title, a few words, and a foot: something on the left, the date on the right. */
export default function Tile({ item, href, frame, foot }: { item: CardItem; href?: string; frame: keyof typeof frames; foot?: ReactNode }) {
    const Head = href ? 'a' : 'div';
    const [box, margin, image] = frames[frame];

    return (
        <li className="row-span-4 grid grid-rows-subgrid pb-12">
            <Head
                className="group row-span-2 grid grid-rows-subgrid"
                {...(href && { href, target: '_blank', rel: 'noopener noreferrer' })}
            >
                <span className={cn('flex items-end', box)}>
                    {item.image && (
                        <span className={cn(slip, margin, 'block transition-transform duration-300 group-[a]:group-hover:-translate-y-1')}>
                            <Image src={item.image} alt="" width={400} height={400} className={cn(image, 'w-auto max-w-full mix-blend-multiply')} />
                        </span>
                    )}
                </span>
                <h3 className="mt-4 font-serif text-lg leading-snug font-medium text-balance transition-colors group-[a]:group-hover:text-accent">
                    {item.title}
                </h3>
            </Head>
            <div className="mt-1.5 text-sm leading-relaxed text-pretty text-neutral-600">
                <ReactMarkdown>{item.content}</ReactMarkdown>
                {item.tags && <p className="mt-1 text-neutral-500">{item.tags.join(' · ')}</p>}
            </div>
            <div className="mt-4">
                <HandLine className="block w-full text-neutral-300" />
                <div className="mt-3 flex items-center justify-between gap-4 text-sm text-neutral-600 tabular-nums">
                    {foot}
                    {item.date && <span className="ml-auto">{item.date}</span>}
                </div>
            </div>
        </li>
    );
}
