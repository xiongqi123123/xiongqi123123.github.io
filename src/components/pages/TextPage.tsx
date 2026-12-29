'use client';

import { Children, isValidElement, type ComponentProps } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { TextPageConfig } from '@/types/page';
import { cn } from '@/lib/utils';
import { Heading, inkLink, rise, serif } from '@/components/ui/drawn';

interface TextPageProps {
    config: TextPageConfig;
    content: string;
    embedded?: boolean;
}

/** An item written as `**name** *date* the rest` puts the date on the right edge and the rest on a line of its own. */
function Item({ children }: ComponentProps<'li'>) {
    const [name, , date, ...rest] = Children.toArray(children);
    if (!isValidElement<{ children: string }>(name) || name.type !== 'strong' || !isValidElement<{ children: string }>(date) || date.type !== 'em') {
        return <li>{children}</li>;
    }
    return (
        <li>
            <div className="flex items-baseline justify-between gap-6">
                <h3 className={cn('text-lg leading-7 text-pretty text-primary', serif(name.props.children))}>{name.props.children}</h3>
                <span className="shrink-0 text-sm tabular-nums">{date.props.children}</span>
            </div>
            <div className="text-[15px] leading-relaxed text-pretty [&_em]:font-serif [&_em]:text-[1.05em] [&_em]:text-primary">{rest}</div>
        </li>
    );
}

export default function TextPage({ config, content, embedded = false }: TextPageProps) {
    return (
        <motion.div variants={rise} className="min-w-0 lg:col-span-full">
            <Heading title={config.title} page={!embedded} />
            {/* Section titles on the left run on into their text on the right, on the same columns as the papers. */}
            <div className="mt-12 grid gap-x-12 gap-y-5 leading-relaxed md:grid-cols-[2fr_3fr] md:gap-y-14 [&>:not(h2)]:md:col-start-2">
                <ReactMarkdown
                    components={{
                        h2: ({ children }) => (
                            <div className="not-first:max-md:mt-9 md:col-start-1!">
                                <Heading title={String(children)} />
                            </div>
                        ),
                        ul: ({ children }) => <ul className="min-w-0 space-y-5 text-neutral-600">{children}</ul>,
                        li: Item,
                        a: (props) => <a {...props} target="_blank" rel="noopener noreferrer" className={inkLink} />,
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </motion.div>
    );
}
