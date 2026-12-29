'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { I18nRuntimeConfig } from '@/types/i18n';

interface LocaleProviderProps {
  config: I18nRuntimeConfig;
  children: ReactNode;
}

export function LocaleProvider({ config, children }: LocaleProviderProps) {
  const initialize = useLocaleStore((state) => state.initialize);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initialize(config);
    setReady(true);
  }, [initialize, config]);

  // Pages are exported in the default language: out of sight until the reader's own is known.
  if (!ready) {
    return <div style={{ visibility: 'hidden' }}>{children}</div>;
  }

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
