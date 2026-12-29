'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import { ProjectPageConfig } from '@/types/page';
import { cn } from '@/lib/utils';
import { useMessages } from '@/lib/i18n/useMessages';
import { HandLine, Heading, inkLink, rise, serif, slip } from '@/components/ui/drawn';
import { Mark } from '@/components/ui/marks';
import Stars from './Stars';

const markdown = {
    a: (props: React.ComponentProps<'a'>) => <a {...props} target="_blank" rel="noopener noreferrer" className={inkLink} />,
    strong: (props: React.ComponentProps<'strong'>) => <strong {...props} className="font-medium text-primary" />,
    code: (props: React.ComponentProps<'code'>) => <code {...props} className="font-mono text-[0.88em]" />,
    ul: (props: React.ComponentProps<'ul'>) => <ul {...props} className="mt-2 list-disc space-y-1 pl-[1.1em] marker:text-clay-soft" />,
};

export default function ProjectsList({ config, embedded = false }: { config: ProjectPageConfig; embedded?: boolean }) {
    const messages = useMessages();

    return (
        <motion.div variants={rise} className="min-w-0 lg:col-span-full">
            <Heading title={config.title} page={!embedded} />
            {config.items.length === 0 && <p className="mt-12 text-neutral-600">{messages.projects.noResults}</p>}
            {/* Same columns as the papers. Every entry is as tall as the tallest, with its foot on the bottom edge. */}
            <div className="mt-12 grid gap-y-14 md:auto-rows-fr">
                {config.items.map((project) => (
                    <article key={project.id} className="grid gap-x-12 gap-y-6 md:grid-cols-[2fr_3fr]">
                        <div>
                            {project.image && (
                                <div className={cn(slip, 'mx-auto w-fit dark:p-3')}>
                                    <Image src={project.image} alt="" width={400} height={400} className="max-h-50 w-auto max-w-full mix-blend-multiply" />
                                </div>
                            )}
                        </div>
                        <div className="flex min-w-0 flex-col">
                            <h3 className="font-serif text-2xl leading-snug font-medium">{project.title}</h3>
                            {project.subtitle && <p className="mt-1 text-neutral-600">{project.subtitle}</p>}
                            <div className="mt-2.5 text-pretty text-neutral-600">
                                <ReactMarkdown components={markdown}>{project.content}</ReactMarkdown>
                            </div>
                            <div className="mt-3 mb-5 text-[15px] leading-[1.65] text-neutral-700">
                                <ReactMarkdown components={markdown}>{project.details}</ReactMarkdown>
                                {project.tags && <p className="mt-2 text-sm text-neutral-500">{project.tags.join(' · ')}</p>}
                            </div>
                            <HandLine className="mt-auto block w-full shrink-0 text-neutral-300" />
                            <div className="mt-3 flex items-center gap-x-6 text-neutral-600 tabular-nums">
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={cn('-ml-0.5 flex items-center gap-1.5 text-primary transition-colors hover:text-accent', serif(messages.projects.repository))}
                                    >
                                        <Mark name="code" className="size-5" />
                                        {messages.projects.repository}
                                    </a>
                                )}
                                <Stars count={project.stars} />
                                {project.date && <span className="ml-auto">{project.date}</span>}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </motion.div>
    );
}
