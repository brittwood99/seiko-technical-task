import type { Language } from '../types';

//builds spoken selected-city header summary for read-aloud in English or Japanese

export function buildSelectedCitySpeech(
  cityName: string,
  notes: string | null | undefined,
  timeText: string | null,
  dateText: string | null,
  lang: Language,
): string {
  if (lang === 'ja') {
    const parts = [`${cityName}。`];
    if (notes) parts.push(`メモ、${notes}。`);
    if (timeText && dateText) parts.push(`現地時刻${timeText}、${dateText}。`);
    return parts.join(' ');
  }

  const parts = [`${cityName}.`];
  if (notes) parts.push(`Note: ${notes}.`);
  if (timeText && dateText) parts.push(`Local time ${timeText}, ${dateText}.`);
  return parts.join(' ');
}
