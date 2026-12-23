import { useSyncExternalStore } from 'react';

type Theme = 'dark' | 'light';

const STORAGE_KEY = 'ms-theme';

// <html class="light"> is the source of truth; index.html sets it before first paint.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['class'] });
  return () => observer.disconnect();
};

const getTheme = (): Theme =>
  document.documentElement.classList.contains('light') ? 'light' : 'dark';

function toggleTheme() {
  const next: Theme = getTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.classList.toggle('light', next === 'light');
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage blocked: the theme still applies to this visit
  }
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, (): Theme => 'dark');
  return { theme, toggleTheme } as const;
}
