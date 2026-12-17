import { useEffect, useState } from 'react';
import type { ThemeMode } from '../types/playbill';

const STORAGE_KEY = 'fourseasons.secondlife.themeMode';

export function useThemeMode(): {
  mode: ThemeMode;
  toggleMode: () => void;
  setMode: (next: ThemeMode) => void;
} {
  const [mode, setMode] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'theater' || saved === 'parchment') return saved;
    } catch {
      // Ignore storage access failures
    }
    return 'theater';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);
    // Keep color-scheme pinned to "only light" so WeChat iOS / Safari Dark Mode
    // never force-inverts our explicit Velvet Theater or Parchment palettes.
    root.style.colorScheme = 'only light';

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'theater' ? '#0B0406' : '#F5EEE4');
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => (prev === 'theater' ? 'parchment' : 'theater'));
  };

  return { mode, toggleMode, setMode };
}
