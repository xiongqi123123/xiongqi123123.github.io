'use client';

import { useState } from 'react';
import { flushSync } from 'react-dom';
import { motion, AnimatePresence, useAnimate } from 'framer-motion';
import Image from 'next/image';
import { Check, Copy } from 'lucide-react';
import { Publication } from '@/types/publication';
import { cn } from '@/lib/utils';
import { resolveAssetPath } from '@/lib/assetPath';
import { useMessages } from '@/lib/i18n/useMessages';
import { HandLine, serif, slip } from '@/components/ui/drawn';
import { Mark, type MarkName } from '@/components/ui/marks';
import FormattedBibTeXText from './FormattedBibTeXText';

const action = (label: string) =>
    cn('group flex cursor-pointer items-center gap-1.5 whitespace-nowrap transition-colors hover:text-accent aria-expanded:text-accent', serif(label));

// An abstract that does not fit shows whole lines only, and its last line trails off to the right.
const trailingOff =
    'max-md:line-clamp-5 md:overflow-hidden md:[mask:linear-gradient(#000_0_0)_top/100%_calc(100%-1lh)_no-repeat,linear-gradient(to_right,#000_55%,transparent)_bottom/100%_1lh_no-repeat]';

export default function PublicationCard({ publication: pub }: { publication: Publication }) {
    const messages = useMessages();
    const [abstractOpen, setAbstractOpen] = useState(false);
    const [bibtexOpen, setBibtexOpen] = useState(false);
    const [column, animate] = useAnimate<HTMLDivElement>();
    const [copied, setCopied] = useState(false);

    // Assets of a publication live in `content/publications/<citation key>/`, mirrored to
    // `/assets/publications/<citation key>/`. Absolute paths and external URLs pass through
    // untouched, so a bare file name in the .bib is just a shorthand for this entry's folder.
    // `scripts/sync-assets.mjs` validates both spellings, so a typo fails the build instead of
    // shipping a broken image.
    const assetScope = `publications/${pub.id}`;
    const previewSrc = resolveAssetPath(pub.preview, assetScope);
    const links: { mark: MarkName; label: string; href?: string | null }[] = [
        { mark: 'page', label: 'PDF', href: resolveAssetPath(pub.pdfUrl, assetScope) },
        { mark: 'code', label: messages.publications.code, href: pub.code },
        { mark: 'link', label: 'DOI', href: pub.doi && `https://doi.org/${pub.doi}` },
    ];

    // The column has its closed and its open height from CSS; this only glides between the two.
    const toggleAbstract = async () => {
        const from = column.current.offsetHeight;
        flushSync(() => setAbstractOpen(!abstractOpen));
        column.current.style.height = '';
        await animate(column.current, { height: [from, column.current.offsetHeight] }, { duration: 0.35 });
        column.current.style.height = '';
    };

    const copy = async () => {
        await navigator.clipboard.writeText(pub.bibtex || '');
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        // With a figure the entry is one fixed height, its links level with the figure's bottom edge; opening something lets it grow.
        // Without one the text takes the whole width and is as tall as it needs to be.
        <article className={cn('grid items-start gap-x-12 gap-y-6', previewSrc && 'md:grid-cols-[2fr_3fr]')}>
            {previewSrc && (
                <div className={cn(slip, 'md:h-80 dark:p-3')}>
                    <Image
                        src={previewSrc}
                        alt=""
                        width={800}
                        height={700}
                        className="h-auto w-full object-contain object-left mix-blend-multiply md:h-full"
                    />
                </div>
            )}

            {/* min-w-0 lets long unbreakable strings (DOIs, URLs) wrap instead of
                stretching this grid child past the page. */}
            <div className="min-w-0">
                <div ref={column} className={cn('flex flex-col', previewSrc && (abstractOpen ? 'md:min-h-80' : 'md:h-80'))}>
                    <h3 className="font-serif text-2xl leading-snug font-medium text-balance md:max-lg:text-xl">
                        <FormattedBibTeXText nodes={pub.titleNodes} fallback={pub.title} />
                    </h3>
                    <p className="mt-2.5 text-neutral-600">
                        {pub.authors.map((author, idx) => (
                            <span key={idx}>
                                <span
                                    className={cn(
                                        author.isHighlighted && 'font-medium text-primary',
                                        author.isCoAuthor && 'underline decoration-neutral-400 underline-offset-4'
                                    )}
                                >
                                    {author.name}
                                </span>
                                {author.isCorresponding && <sup>†</sup>}
                                {idx < pub.authors.length - 1 && ', '}
                            </span>
                        ))}
                    </p>
                    <p className="mt-0.5 text-neutral-600">
                        <span className="font-serif text-[1.05em] text-primary italic">
                            {pub.journal || pub.conference || pub.type.replace('-', ' ')}
                        </span>
                        , {pub.year}
                    </p>

                    <div className="mt-3 min-h-0 flex-1 overflow-hidden">
                        <p
                            className={cn(
                                'text-[15px] leading-[1.65] text-neutral-700',
                                pub.abstract && !abstractOpen && [trailingOff, previewSrc ? 'md:max-h-[round(down,100%,1lh)]' : 'md:max-h-[4lh]']
                            )}
                        >
                            {pub.abstract || pub.description}
                        </p>
                    </div>

                    <HandLine className="mt-4 block w-full shrink-0 text-neutral-300" />
                    {/* A mark in front leads away from the page; a caret behind opens something right here. */}
                    <div className="mt-3 flex shrink-0 flex-wrap justify-between gap-x-4 gap-y-3">
                        {/* Pulled out by the margin inside a mark, so its ink starts on the text's left edge. */}
                        <div className="-ml-0.5 flex gap-x-4 lg:gap-x-6">
                            {links.filter(({ href }) => href).map(({ mark, label, href }) => (
                                <a key={label} href={href!} target="_blank" rel="noopener noreferrer" className={action(label)}>
                                    <Mark name={mark} className="size-5" />
                                    {label}
                                </a>
                            ))}
                        </div>
                        <div className="-mr-[3px] flex gap-x-4 lg:gap-x-6">
                            {pub.abstract && (
                                <Toggle label={messages.publications.abstract} open={abstractOpen} onClick={toggleAbstract} />
                            )}
                            {pub.bibtex && (
                                <Toggle label={messages.publications.bibtex} open={bibtexOpen} onClick={() => setBibtexOpen(!bibtexOpen)} />
                            )}
                        </div>
                    </div>
                </div>

                <AnimatePresence initial={false}>
                    {bibtexOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                        >
                            <div className="relative mt-4 rounded-lg bg-neutral-100 p-4 pr-12">
                                <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap text-neutral-700">{pub.bibtex}</pre>
                                <button
                                    type="button"
                                    onClick={copy}
                                    className="absolute top-3 right-3 cursor-pointer p-1 text-neutral-500 transition-colors hover:text-accent"
                                    aria-label={messages.common.copyToClipboard}
                                >
                                    {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </article>
    );
}

function Toggle({ label, open, onClick }: { label: string; open: boolean; onClick: () => void }) {
    return (
        <button type="button" aria-expanded={open} onClick={onClick} className={action(label)}>
            {label}
            <Mark name="caret" className="size-4 transition-transform duration-300 group-aria-expanded:rotate-180" />
        </button>
    );
}
