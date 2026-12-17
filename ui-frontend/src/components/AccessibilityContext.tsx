import { useCallback, useEffect, useMemo, useState } from 'react';
import { translations } from '../constants';
import { persistPreference } from '../functions/persistPreference';
import { readStoredFontSize } from '../functions/readStoredFontSize';
import { readStoredLang } from '../functions/readStoredLang';
import { readStoredTheme } from '../functions/readStoredTheme';
import { AccessibilityContext } from '../hooks/useAccessibility';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import type {
  AccessibilityContextValue,
  AccessibilityProviderProps,
  FontSize,
  Language,
  Theme,
} from '../types';

//provides global font size, language, theme, and read-aloud speech state to the app

export function AccessibilityProvider({ children }: AccessibilityProviderProps) {
  const [fontSize, setFontSizeState] = useState<FontSize>(readStoredFontSize);
  const [lang, setLangState] = useState<Language>(readStoredLang);
  const [theme, setThemeState] = useState<Theme>(readStoredTheme);

  const locale = lang === 'ja' ? 'ja-JP' : 'en-GB';
  const { speechSupported, speakingId, toggleSpeak, stopSpeaking, resetWarmup } =
    useSpeechSynthesis(lang, locale);

  const setFontSize = useCallback((next: FontSize) => {
    setFontSizeState(next);
    persistPreference('fontSize', next);
  }, []);

  const setLang = useCallback(
    (next: Language) => {
      stopSpeaking();
      resetWarmup();
      setLangState(next);
      persistPreference('lang', next);
    },
    [stopSpeaking, resetWarmup],
  );

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    persistPreference('theme', next);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fontSize = fontSize;
    root.dataset.theme = theme;
    root.lang = lang;
  }, [fontSize, theme, lang]);

  const value = useMemo<AccessibilityContextValue>(
    () => ({
      fontSize,
      setFontSize,
      lang,
      setLang,
      locale,
      theme,
      setTheme,
      t: translations[lang],
      speechSupported,
      speakingId,
      toggleSpeak,
      stopSpeaking,
    }),
    [
      fontSize,
      setFontSize,
      lang,
      setLang,
      locale,
      theme,
      setTheme,
      speechSupported,
      speakingId,
      toggleSpeak,
      stopSpeaking,
    ],
  );

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}
