'use client';

import { motion } from 'framer-motion';
import { useLocaleStore } from '@/lib/stores/localeStore';
import { useMessages } from '@/lib/i18n/useMessages';
import { BearCar } from '@/components/ui/Bear';
import { HandLine } from '@/components/ui/drawn';

interface FooterProps {
  lastUpdated?: string;
  lastUpdatedByLocale?: Record<string, string | undefined>;
  defaultLocale?: string;
}

export default function Footer({ lastUpdated, lastUpdatedByLocale, defaultLocale = 'en' }: FooterProps) {
  const locale = useLocaleStore((state) => state.locale);
  const messages = useMessages();

  const resolvedLastUpdated =
    lastUpdatedByLocale?.[locale] ||
    (defaultLocale ? lastUpdatedByLocale?.[defaultLocale] : undefined) ||
    lastUpdated ||
    new Date().toLocaleDateString(locale || 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <motion.footer initial="hidden" whileInView="shown" viewport={{ once: true }} className="overflow-x-clip">
      {/* The road runs off both sides of the page; the bear drives in along it and parks. */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="-mb-1 ml-auto w-28"
          variants={{ hidden: { x: '-60vw' }, shown: { x: 0 } }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <BearCar className="w-full" />
        </motion.div>
      </div>
      <HandLine className="block w-full" />
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-1 px-4 pt-4 pb-8 text-xs text-neutral-500 sm:px-6 lg:px-8">
        <p>{messages.footer.lastUpdated} {resolvedLastUpdated}</p>
        <a href="https://github.com/xyjoey/PRISM" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
          {messages.footer.builtWithPrism}
        </a>
      </div>
    </motion.footer>
  );
}
