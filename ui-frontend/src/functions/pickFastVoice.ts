import type { Language } from '../types';
import { isEspeakVoice } from './isEspeakVoice';
import { normalizeLangTag } from './normalizeLangTag';

//picks the fastest local browser voice matching the active language and locale

export function pickFastVoice(
  voices: SpeechSynthesisVoice[],
  lang: Language,
  locale: string,
): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  const langPrefix = lang.toLowerCase();
  const localeLower = normalizeLangTag(locale);

  const isExact = (v: SpeechSynthesisVoice) => normalizeLangTag(v.lang) === localeLower;
  const isLang = (v: SpeechSynthesisVoice) => {
    const norm = normalizeLangTag(v.lang);
    return norm === langPrefix || norm.startsWith(`${langPrefix}-`);
  };

  // Prefer fast, already-loaded local voices so playback starts immediately and onend fires accurately.
  return (
    voices.find((v) => v.localService && v.default && isExact(v)) ??
    voices.find((v) => v.localService && !isEspeakVoice(v) && isExact(v)) ??
    voices.find((v) => v.localService && isExact(v)) ??
    voices.find((v) => v.localService && v.default && isLang(v)) ??
    voices.find((v) => v.localService && !isEspeakVoice(v) && isLang(v)) ??
    voices.find((v) => v.localService && isLang(v)) ??
    voices.find((v) => v.default && isExact(v)) ??
    voices.find((v) => isExact(v)) ??
    voices.find((v) => isLang(v)) ??
    null
  );
}
