'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Publication } from '@/types/publication';
import { useMessages } from '@/lib/i18n/useMessages';
import PublicationCard from '@/components/publications/PublicationCard';
import { Heading, inkLink, rise } from '@/components/ui/drawn';

interface SelectedPublicationsProps {
    publications: Publication[];
    title?: string;
    enableOnePageMode?: boolean;
}

export default function SelectedPublications({ publications, title, enableOnePageMode = false }: SelectedPublicationsProps) {
    const messages = useMessages();

    return (
        <motion.section variants={rise} className="min-w-0 lg:col-span-full">
            <Heading
                title={title || messages.home.selectedPublications}
                aside={
                    <Link href={enableOnePageMode ? '/#publications' : '/publications'} className={inkLink}>
                        {messages.home.viewAll}
                    </Link>
                }
            />
            <div className="mt-7 space-y-12">
                {publications.map((pub) => (
                    <PublicationCard key={pub.id} publication={pub} />
                ))}
            </div>
        </motion.section>
    );
}
