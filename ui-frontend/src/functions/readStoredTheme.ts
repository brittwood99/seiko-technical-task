import { STORAGE_KEYS } from '../constants';
import type { Theme } from '../types';

//reads the saved theme preference from localStorage, falling back to system preference

export function readStoredTheme(): Theme {
  try {
    const value = window.localStorage.getItem(STORAGE_KEYS.theme);
    if (value === 'light' || value === 'dark') return value;
  } catch {
    // Ignore storage access errors
  }
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}
