'use client';

import { useEffect, useState } from 'react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { I18nRuntimeConfig } from '@/types/i18n';

interface LanguageToggleProps {
  i18n: I18nRuntimeConfig;
}

/** Names the language a click switches to. With more than two it steps through them. */
export default function LanguageToggle({ i18n }: LanguageToggleProps) {
  const { locale, setLocale } = useLocaleStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!i18n.enabled || !i18n.switcher || i18n.locales.length <= 1) {
    return null;
  }

  const current = mounted && i18n.locales.includes(locale) ? locale : i18n.defaultLocale;
  const next = i18n.locales[(i18n.locales.indexOf(current) + 1) % i18n.locales.length];

  return (
    <button
      type="button"
      lang={next}
      onClick={() => setLocale(next)}
      // As wide as the longest label, so nothing beside it moves when the language changes.
      className="grid cursor-pointer py-2 text-right text-sm text-neutral-600 transition-colors hover:text-accent"
    >
      {i18n.locales.map((code) => (
        <span key={code} aria-hidden={code !== next} className={code === next ? 'col-start-1 row-start-1' : 'invisible col-start-1 row-start-1'}>
          {i18n.labels[code] || code}
        </span>
      ))}
    </button>
  );
}
