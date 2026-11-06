'use client';

// ThemeToggle: cycles light -> dark -> system, keeping the DOM `dark` class,
// localStorage, and uiSlice.theme in sync. While in "system" mode it follows
// prefers-color-scheme changes live.

import { useEffect } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

import { setTheme, type Theme } from '@/store/slices/uiSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { Button } from '@/components/ui/button';

const ORDER: Theme[] = ['light', 'dark', 'system'];
const ICONS = { light: Sun, dark: Moon, system: Monitor };
const LABELS = { light: 'Light', dark: 'Dark', system: 'System' };

function systemPrefersDark() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );
}

function applyTheme(mode: Theme) {
  if (typeof document === 'undefined') return;
  const isDark = mode === 'dark' || (mode === 'system' && systemPrefersDark());
  document.documentElement.classList.toggle('dark', isDark);
}

export default function ThemeToggle() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.ui.theme);

  // Align the store with the persisted choice (the head script already set the class).
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem('theme');
    } catch {
      /* storage unavailable */
    }
    if (stored && ORDER.includes(stored as Theme) && stored !== theme) {
      dispatch(setTheme(stored as Theme));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Follow the OS preference live while in "system" mode.
  useEffect(() => {
    if (theme !== 'system' || typeof window === 'undefined') return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyTheme('system');
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [theme]);

  const cycle = () => {
    const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length];
    dispatch(setTheme(next));
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable */
    }
    applyTheme(next);
  };

  const Icon = ICONS[theme] || Monitor;
  const label = LABELS[theme] || 'System';

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={cycle}
      aria-label={`Theme: ${label} (click to change)`}
      title={`Theme: ${label}`}
      className="h-11 w-11 text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      <Icon className="!size-[18px]" aria-hidden="true" />
    </Button>
  );
}
