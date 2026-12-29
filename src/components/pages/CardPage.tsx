'use client';

import { motion } from 'framer-motion';
import { CardPageConfig } from '@/types/page';
import { cn } from '@/lib/utils';
import { Heading, rise, serif } from '@/components/ui/drawn';
import { Mark } from '@/components/ui/marks';
import Tile, { tiles } from '@/components/ui/Tile';

export default function CardPage({ config, embedded = false }: { config: CardPageConfig; embedded?: boolean }) {
    return (
        <motion.div variants={rise} className="min-w-0 lg:col-span-full">
            <Heading title={config.title} page={!embedded} />
            <ul className={cn(tiles, 'mt-12 sm:grid-cols-2 lg:grid-cols-3')}>
                {config.items.map((item) => (
                    <Tile
                        key={item.id}
                        item={item}
                        href={item.link || item.attachments?.[0]?.file}
                        frame="sheet"
                        foot={
                            <>
                                {item.subtitle && <span className={cn('text-base text-primary', serif(item.subtitle))}>{item.subtitle}</span>}
                                {item.attachments?.map(({ file, label }) => (
                                    <a
                                        key={file}
                                        href={file}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1 transition-colors hover:text-accent"
                                    >
                                        <Mark name="page" className="size-4" />
                                        {label}
                                    </a>
                                ))}
                            </>
                        }
                    />
                ))}
            </ul>
        </motion.div>
    );
}
