import { STORAGE_KEYS } from '../constants';
import type { Language } from '../types';

//reads the saved language preference from localStorage (defaults to English)

export function readStoredLang(): Language {
  try {
    const value = window.localStorage.getItem(STORAGE_KEYS.lang);
    if (value === 'en' || value === 'ja') return value;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}
