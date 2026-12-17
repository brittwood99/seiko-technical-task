import type { CurrentWeather, Language } from '../types';

//builds spoken city-summary card text for read-aloud in English or Japanese

export function buildCitySummarySpeech(
  cityName: string,
  countryName: string,
  notes: string | null | undefined,
  weather: CurrentWeather | null,
  formattedLocalTime: string | null,
  lang: Language,
): string {
  const cond = weather?.weather[0];

  if (lang === 'ja') {
    const parts = [`${cityName}、${countryName}。`];
    if (notes) parts.push(`メモ、${notes}。`);
    if (weather) {
      const temp = Math.round(weather.main.temp);
      parts.push(`現在の気温${temp}度${cond?.description ? `、${cond.description}` : ''}。`);
      if (formattedLocalTime) parts.push(`現地時刻${formattedLocalTime}。`);
    }
    return parts.join(' ');
  }

  const parts = [`${cityName}, ${countryName}.`];
  if (notes) parts.push(`Note: ${notes}.`);
  if (weather) {
    const temp = Math.round(weather.main.temp);
    parts.push(
      `Currently ${temp} degrees Celsius${cond?.description ? `, ${cond.description}` : ''}.`,
    );
    if (formattedLocalTime) parts.push(`Local time ${formattedLocalTime}.`);
  }
  return parts.join(' ');
}
