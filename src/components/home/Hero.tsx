'use client';

import { Fragment } from 'react';
import { motion } from 'framer-motion';
import type { SiteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { HandLine, rise, serif, Stroked } from '@/components/ui/drawn';
import { Drawing } from '@/components/ui/marks';
import Portrait from './Portrait';

export interface HeroText {
    greeting?: string;
    /** Words between asterisks get a crayon stroke: "machines that *see*". */
    headline?: string;
}

interface HeroProps {
    author: SiteConfig['author'];
    social: SiteConfig['social'];
    text: HeroText;
}

// The line is drawn stretch by stretch, and each thing drops onto it.
const shelf = { shown: { transition: { delayChildren: 0.2, staggerChildren: 0.06 } } };
const landing = {
    hidden: { opacity: 0, y: -14 },
    shown: { opacity: 1, y: 0, transition: { type: 'spring' as const, bounce: 0.45, duration: 0.6 } },
};

export default function Hero({ author, social, text }: HeroProps) {
    const links = [
        { drawing: 'mail', label: social.email, href: social.email && `mailto:${social.email}` },
        { drawing: 'scholar', label: 'Google Scholar', href: social.google_scholar },
        { drawing: 'github', label: 'GitHub', href: social.github },
        { drawing: 'orcid', label: 'ORCID', href: social.orcid },
        { drawing: 'pagoda', label: social.location, href: social.location_url, title: social.location_details?.join(' ') },
    ].filter(({ label, href }) => label && href);

    return (
        <div className="grid items-center gap-x-16 gap-y-32 md:grid-cols-[minmax(0,1fr)_17rem] lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-x-24">
            <motion.div variants={rise}>
                <h1 className="font-serif text-4xl leading-[1.25] font-medium tracking-[-0.01em] text-balance break-keep sm:text-5xl sm:leading-[1.2] lg:text-6xl lg:leading-[1.15]">
                    <span className="mb-2 block text-neutral-500">{text.greeting || author.name}</span>
                    {text.headline?.split('*').map((part, i) => (i % 2 ? <Stroked key={i}>{part}</Stroked> : part))}
                </h1>
                <ul className="mt-9 flex flex-wrap gap-x-12 gap-y-5">
                    {author.roles.map(({ place, role, drawing }) => (
                        <li key={place} className="flex items-center gap-3.5">
                            <Drawing name={drawing} className="-ml-0.5 w-12 shrink-0" />
                            <div>
                                <p className={cn('text-xl leading-snug', serif(place))}>{place}</p>
                                <p className="text-sm text-neutral-600">{role}</p>
                            </div>
                        </li>
                    ))}
                </ul>
                {/* A shelf: every link stands on its own stretch of one line, so the line follows when the row wraps. */}
                <motion.ul variants={shelf} className="mt-7 flex flex-wrap gap-y-5">
                    {links.map(({ drawing, label, href, title }) => (
                        <li key={label} className="relative flex-auto">
                            <HandLine className="absolute top-[41px] left-0 w-[calc(100%+1px)]" />
                            <a
                                href={href}
                                title={title}
                                className="group relative block w-fit pr-6 transition-colors hover:text-accent"
                                {...(!href?.startsWith('mailto:') && { target: '_blank', rel: 'noopener noreferrer' })}
                            >
                                <motion.span variants={landing} className="block w-fit text-primary">
                                    <Drawing name={drawing} className="-ml-0.5 size-11 transition-transform duration-300 motion-safe:group-hover:-translate-y-1" />
                                </motion.span>
                                <span className={cn('mt-2 block text-[17px] leading-snug whitespace-nowrap', serif(label))}>
                                    {/* The blank half of a full-width comma is taken back, or it tears "西安，中国" apart. */}
                                    {label?.split('，').map((part, i) => (
                                        <Fragment key={part}>
                                            {i > 0 && <span className="-mr-[0.45em]">，</span>}
                                            {part}
                                        </Fragment>
                                    ))}
                                </span>
                            </a>
                        </li>
                    ))}
                </motion.ul>
            </motion.div>

            <Portrait src={author.avatar} alt={author.name} />
        </div>
    );
}
