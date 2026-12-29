'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useThemeStore, type Theme } from '@/lib/stores/themeStore';
import { useMessages } from '@/lib/i18n/useMessages';

const order: Theme[] = ['system', 'light', 'dark'];
const icons = { system: Monitor, light: Sun, dark: Moon };

export function ThemeToggle() {
  const { theme, setTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  const messages = useMessages();

  useEffect(() => {
    setMounted(true);
  }, []);

  const current = mounted ? theme : 'system';
  const Icon = icons[current];
  const label = `${messages.theme.currentTheme}: ${messages.theme[current]}. ${messages.theme.cycleTheme}.`;

  return (
    <button
      type="button"
      onClick={() => setTheme(order[(order.indexOf(current) + 1) % order.length])}
      className="cursor-pointer p-2 text-neutral-600 transition-colors hover:text-accent"
      title={label}
      aria-label={label}
    >
      <motion.span key={current} className="block" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
        <Icon className="size-4" />
      </motion.span>
    </button>
  );
}
