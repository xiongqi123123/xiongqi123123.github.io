'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Publication } from '@/types/publication';
import { PublicationPageConfig } from '@/types/page';
import { useMessages } from '@/lib/i18n/useMessages';
import { BearSheet } from '@/components/ui/Bear';
import { HandLine, Heading, rise } from '@/components/ui/drawn';
import { Mark } from '@/components/ui/marks';
import PublicationCard from './PublicationCard';

interface PublicationsListProps {
    config: PublicationPageConfig;
    publications: Publication[];
    embedded?: boolean;
}

export default function PublicationsList({ config, publications, embedded = false }: PublicationsListProps) {
    const messages = useMessages();
    const [query, setQuery] = useState('');
    const [year, setYear] = useState<number>();
    const [type, setType] = useState<Publication['type']>();

    const years = [...new Set(publications.map((pub) => pub.year))].sort((a, b) => b - a);
    const types = [...new Set(publications.map((pub) => pub.type))].sort();

    const found = publications.filter(
        (pub) =>
            (!year || pub.year === year) &&
            (!type || pub.type === type) &&
            [pub.title, pub.journal, pub.conference, ...pub.authors.map((author) => author.name)].some((text) =>
                text?.toLowerCase().includes(query.trim().toLowerCase())
            )
    );

    return (
        <motion.div variants={rise} className="min-w-0 lg:col-span-full">
            <Heading title={config.title} page={!embedded} />

            {/* On the papers' own columns: what to pick on the left, what to look for on the right. */}
            <div className="mt-8 grid items-center gap-x-12 gap-y-4 md:grid-cols-[2fr_3fr]">
                <div className="flex flex-wrap gap-x-10 gap-y-1 md:max-lg:gap-x-6">
                    <Picks id="year" options={years} picked={year} onPick={setYear} />
                    <Picks id="type" options={types} picked={type} onPick={setType} name={(t) => messages.publications.types[t] || t.replace('-', ' ')} />
                </div>
                <label className="relative flex items-center gap-2 text-neutral-500 transition-colors focus-within:text-accent">
                    <Mark name="search" className="-ml-0.5 size-5 shrink-0" />
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={messages.publications.searchPlaceholder}
                        aria-label={messages.publications.searchPlaceholder}
                        className="w-full bg-transparent py-2 text-primary outline-none placeholder:text-neutral-500"
                    />
                    <HandLine className="absolute -bottom-0.5 left-0 w-full" />
                </label>
            </div>

            {/* The gaps belong to the entries, so they close together with them. */}
            <div className="mt-12 -mb-14">
                <AnimatePresence initial={false}>
                    {found.map((pub) => (
                        <motion.div
                            key={pub.id}
                            // Named, not inline: an entry that comes back also has to tell its hand lines to draw themselves.
                            variants={{ hidden: { height: 0, opacity: 0 }, shown: { height: 'auto', opacity: 1 } }}
                            initial="hidden"
                            animate="shown"
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-y-clip"
                        >
                            <div className="pb-14">
                                <PublicationCard publication={pub} />
                            </div>
                        </motion.div>
                    ))}
                    {found.length === 0 && (
                        <motion.div
                            key="none"
                            variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { delay: 0.3 } } }}
                            initial="hidden"
                            animate="shown"
                            exit={{ opacity: 0, transition: { duration: 0 } }}
                            className="flex items-center gap-10 pt-16 pb-14 sm:pl-[12%]"
                        >
                            <BearSheet className="w-36 shrink-0" />
                            <p role="status" className="font-serif text-xl">{messages.publications.noResults}</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

interface PicksProps<T> {
    id: string;
    options: T[];
    picked?: T;
    onPick: (option?: T) => void;
    name?: (option: T) => string;
}

/** Words to filter by. The chosen one is underlined, like the current page in the navigation; again on it lets it go. */
function Picks<T extends string | number>({ id, options, picked, onPick, name = String }: PicksProps<T>) {
    if (options.length < 2) return null;
    return (
        <div className="flex gap-x-5 md:max-lg:gap-x-3">
            {options.map((option) => (
                <button
                    key={option}
                    type="button"
                    aria-pressed={option === picked}
                    onClick={() => onPick(option === picked ? undefined : option)}
                    className="relative cursor-pointer py-2 text-neutral-600 tabular-nums transition-colors first-letter:uppercase hover:text-primary aria-pressed:text-primary"
                >
                    {name(option)}
                    {option === picked && (
                        <motion.span
                            layoutId={`picked-${id}`}
                            className="absolute inset-x-0 bottom-1 h-0.5 rounded-full bg-accent"
                            transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                        />
                    )}
                </button>
            ))}
        </div>
    );
}
