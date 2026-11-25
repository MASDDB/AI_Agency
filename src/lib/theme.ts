/**
 * Theme store: dark (default) + light.
 *
 * The initial theme is decided by an inline script in index.html so the first
 * paint is already correct (no flash). This module is the single source of
 * truth after hydration: it reads the resolved attribute, lets components
 * switch it, and keeps `localStorage`, the <html> attribute, `color-scheme`
 * and both theme-color meta tags in sync.
 */

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'lillian-theme';
const DARK_COLOR = '#04090e';
const LIGHT_COLOR = '#f7f9fb';

const listeners = new Set<(theme: Theme) => void>();

function readDom(): Theme {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export function getTheme(): Theme {
  return readDom();
}

export function getStoredPreference(): Theme | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === 'light' || raw === 'dark' ? raw : null;
  } catch {
    return null;
  }
}

export function systemPrefersLight(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: light)').matches;
}

function syncHead(theme: Theme) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;

  const color = theme === 'light' ? LIGHT_COLOR : DARK_COLOR;
  // Both tags so the browser chrome follows the active theme.
  root.querySelectorAll('meta[name="theme-color"]').forEach((meta, index) => {
    meta.setAttribute('content', index === 0 ? color : theme);
  });

  const scheme = document.querySelector('meta[name="color-scheme"]');
  if (scheme) scheme.setAttribute('content', theme);
}

/**
 * Swap the theme.
 *
 * Chromium will not interpolate a colour that resolves from a custom property:
 * if one of those properties changes while an element has a `background-color`
 * transition, the element keeps the outgoing theme's colour. So the swap is
 * applied synchronously with transitions suspended for two frames, which
 * always lands on the correct colours, which is the same thing a first load shows.
 * (A View Transition cross-fade is deliberately not used: it is skipped
 * entirely when the document is hidden, which would leave a stale theme.)
 */
function commitTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add('theme-swap');

  syncHead(theme);
  // Force a style recalculation while transitions are suspended.
  void root.offsetHeight;

  window.requestAnimationFrame(() =>
    window.requestAnimationFrame(() => root.classList.remove('theme-swap'))
  );
}

export function setTheme(theme: Theme, persist = true) {
  if (typeof document === 'undefined') return;
  commitTheme(theme);
  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage disabled; session-only switch is fine */
    }
  }
  listeners.forEach((fn) => fn(theme));
}

export function toggleTheme(): Theme {
  const next: Theme = getTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
}

export function subscribe(fn: (theme: Theme) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
