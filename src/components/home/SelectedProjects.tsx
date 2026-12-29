'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CardItem } from '@/types/page';
import { cn } from '@/lib/utils';
import { useMessages } from '@/lib/i18n/useMessages';
import Stars from '@/components/projects/Stars';
import { Heading, inkLink, rise } from '@/components/ui/drawn';
import Tile, { tiles } from '@/components/ui/Tile';

interface SelectedProjectsProps {
    projects: CardItem[];
    title?: string;
    enableOnePageMode?: boolean;
}

export default function SelectedProjects({ projects, title, enableOnePageMode = false }: SelectedProjectsProps) {
    const messages = useMessages();

    return (
        <motion.section variants={rise} className="min-w-0 lg:col-span-full">
            <Heading
                title={title || messages.home.selectedProjects}
                aside={
                    <Link href={enableOnePageMode ? '/#projects' : '/projects'} className={inkLink}>
                        {messages.home.viewAll}
                    </Link>
                }
            />
            <ul className={cn(tiles, 'mt-7 md:grid-cols-3')}>
                {projects.map((project) => (
                    <Tile key={project.id} item={project} href={project.link} frame="logo" foot={<Stars count={project.stars} />} />
                ))}
            </ul>
        </motion.section>
    );
}
