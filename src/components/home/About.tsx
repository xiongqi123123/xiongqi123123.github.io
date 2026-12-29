'use client';

import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { useMessages } from '@/lib/i18n/useMessages';
import { Heading, inkLink, rise } from '@/components/ui/drawn';

interface AboutProps {
    content: string;
    title?: string;
}

export default function About({ content, title }: AboutProps) {
    const messages = useMessages();

    return (
        <motion.section variants={rise} className="min-w-0">
            <Heading title={title || messages.home.about} />
            <div className="mt-4 leading-[1.75] text-neutral-700">
                <ReactMarkdown
                    components={{
                        p: ({ children }) => <p className="mb-4 text-pretty last:mb-0">{children}</p>,
                        ul: ({ children }) => <ul className="mb-4 list-disc space-y-1 pl-5">{children}</ul>,
                        ol: ({ children }) => <ol className="mb-4 list-decimal space-y-1 pl-5">{children}</ol>,
                        a: ({ href, children }) => (
                            <a href={href} target="_blank" rel="noopener noreferrer" className={inkLink}>{children}</a>
                        ),
                        strong: ({ children }) => <strong className="font-medium text-primary">{children}</strong>,
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </motion.section>
    );
}
