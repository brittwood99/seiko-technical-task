import { createContext, useContext } from 'react';
import type { AccessibilityContextValue } from '../types';

export const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

//returns the current accessibility settings and speech controls from context

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return ctx;
}
