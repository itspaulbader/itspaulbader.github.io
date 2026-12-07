'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Mode = 'day' | 'night';
const STORAGE_KEY = 'paul-portfolio-theme';
const ThemeContext = createContext({ mode: 'day' as Mode, toggle: () => {} });

/** Runs before paint so the page never flashes the wrong theme. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem('${STORAGE_KEY}')}catch(e){}document.documentElement.dataset.theme=t==='day'||t==='night'?t:matchMedia('(prefers-color-scheme: dark)').matches?'night':'day'})()`;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>('day');
  useEffect(() => {
    const preference = matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(STORAGE_KEY); } catch {}
      const next: Mode = saved === 'day' || saved === 'night' ? saved : preference.matches ? 'night' : 'day';
      document.documentElement.dataset.theme = next;
      setMode(next);
    };
    sync();
    preference.addEventListener('change', sync);
    window.addEventListener('storage', sync);
    return () => { preference.removeEventListener('change', sync); window.removeEventListener('storage', sync); };
  }, []);
  const toggle = () => {
    const next: Mode = document.documentElement.dataset.theme === 'night' ? 'day' : 'night';
    document.documentElement.dataset.theme = next;
    setMode(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch {}
  };
  return <ThemeContext.Provider value={{ mode, toggle }}>{children}</ThemeContext.Provider>;
}

export function ThemeToggle() {
  const { mode, toggle } = useContext(ThemeContext);
  return <button type="button" className="theme-toggle" role="switch" aria-checked={mode === 'night'} aria-label="Night mode"
    title={`Switch to ${mode === 'night' ? 'day' : 'night'} mode`} onClick={toggle}>
    {mode === 'night' ? <Sun aria-hidden="true"/> : <Moon aria-hidden="true"/>}
  </button>;
}
