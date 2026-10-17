import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { getTheme, setTheme, subscribe, systemPrefersLight, getStoredPreference, type Theme } from '../lib/theme';

interface ThemeToggleProps {
  className?: string;
}

/**
 * Two-state light/dark switch. Renders the resolved theme, so it matches the
 * inline pre-paint script instead of guessing.
 */
const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const [theme, setLocalTheme] = useState<Theme>('dark');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLocalTheme(getTheme());
    setReady(true);

    const unsubscribe = subscribe(setLocalTheme);

    // Follow the OS only while the visitor has never picked a theme.
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (event: MediaQueryListEvent) => {
      if (getStoredPreference()) return;
      setTheme(event.matches ? 'light' : 'dark', false);
    };
    mq.addEventListener?.('change', onChange);

    return () => {
      unsubscribe();
      mq.removeEventListener?.('change', onChange);
    };
  }, []);

  const isLight = theme === 'light';
  const label = isLight ? 'Switch to dark mode' : 'Switch to light mode';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={label}
      title={label}
      onClick={() => setTheme(isLight ? 'dark' : 'light')}
      className={`group relative inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full border border-line bg-raise/80 p-1 transition-colors duration-300 hover:border-accent/60 ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 flex h-7 w-7 items-center justify-center rounded-full bg-surface shadow-card transition-transform duration-500 ease-smooth ${
          isLight ? 'translate-x-[1.9rem]' : 'translate-x-0'
        }`}
      >
        {ready && isLight ? (
          <Sun className="h-4 w-4 text-accent" />
        ) : (
          <Moon className="h-4 w-4 text-accent" />
        )}
      </span>
      <span aria-hidden="true" className="pointer-events-none flex w-full items-center justify-between px-0.5">
        <Moon className={`h-3.5 w-3.5 transition-opacity duration-300 ${isLight ? 'opacity-45' : 'opacity-0'}`} />
        <Sun className={`h-3.5 w-3.5 transition-opacity duration-300 ${isLight ? 'opacity-0' : 'opacity-45'}`} />
      </span>
    </button>
  );
};

export default ThemeToggle;

export { systemPrefersLight };
