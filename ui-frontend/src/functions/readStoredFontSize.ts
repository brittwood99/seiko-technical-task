import { STORAGE_KEYS } from '../constants';
import type { FontSize } from '../types';

//reads the saved font size preference from localStorage (defaults to small)

export function readStoredFontSize(): FontSize {
  try {
    const value = window.localStorage.getItem(STORAGE_KEYS.fontSize);
    if (value === 'small' || value === 'medium' || value === 'large' || value === 'xlarge') {
      return value;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'small';
}
