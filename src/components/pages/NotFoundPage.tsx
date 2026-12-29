'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useMessages } from '@/lib/i18n/useMessages';
import { BearSheet } from '@/components/ui/Bear';
import { inkLink, inTurn, rise, Stroked } from '@/components/ui/drawn';
import { Glass } from '@/components/ui/marks';

export default function NotFoundPage() {
    const { notFound } = useMessages();

    return (
        <motion.div
            variants={inTurn}
            initial="hidden"
            animate="shown"
            className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl content-center items-center gap-x-24 gap-y-32 px-4 pt-10 pb-24 sm:px-6 md:grid-cols-[minmax(0,1fr)_19rem] lg:px-8"
        >
            <motion.div variants={rise}>
                <h1 className="font-serif text-4xl leading-[1.25] font-medium tracking-[-0.01em] text-balance break-keep sm:text-5xl sm:leading-[1.2] lg:text-6xl lg:leading-[1.15]">
                    <span className="mb-2 block text-neutral-500">404</span>
                    {notFound.headline.split('*').map((part, i) => (i % 2 ? <Stroked key={i}>{part}</Stroked> : part))}
                </h1>
                <p className="mt-9 text-lg">
                    <Link href="/" className={inkLink}>{notFound.home}</Link>
                </p>
            </motion.div>
            <motion.div variants={rise} className="[--ink:var(--primary)] md:mt-24">
                <BearSheet className="mx-auto w-full max-w-[17rem] md:max-w-none">
                    <div className="absolute top-[50%] left-[46%] w-[40%] rounded-full bg-background">
                        <Glass />
                    </div>
                </BearSheet>
            </motion.div>
        </motion.div>
    );
}
