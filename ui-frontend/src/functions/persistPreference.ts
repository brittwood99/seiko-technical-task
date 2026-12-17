import { STORAGE_KEYS } from '../constants';

//saves a single accessibility preference into localStorage

export function persistPreference(key: keyof typeof STORAGE_KEYS, value: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS[key], value);
  } catch {
    // Ignore storage errors
  }
}
