import { timeFmt } from '../constants';
import type { Forecast, Language } from '../types';
import { localTime } from './localTime';

//builds spoken 5-day forecast text for read-aloud in English or Japanese

export function buildForecastSpeech(
  cityName: string,
  forecast: Forecast,
  lang: Language,
  locale: string,
): string {
  if (forecast.list.length === 0) return '';

  const temps = forecast.list.map((e) => e.main.temp);
  const minTemp = Math.round(Math.min(...temps));
  const maxTemp = Math.round(Math.max(...temps));
  const nextSlots = forecast.list.slice(0, 3);

  if (lang === 'ja') {
    const slotSummaries = nextSlots.map((e) => {
      const slotTime = localTime(e.dt, forecast.city.timezone, timeFmt, locale);
      const desc = e.weather[0]?.description ?? '';
      const temp = Math.round(e.main.temp);
      const rain = Math.round(e.pop * 100);
      return `${slotTime}は${temp}度${desc ? `、${desc}` : ''}、降水確率${rain}パーセント`;
    });
    return `${cityName}の5日間予報。全体の気温は最低${minTemp}度から最高${maxTemp}度です。直近の予報。${slotSummaries.join('。')}。`;
  }

  const slotSummaries = nextSlots.map((e) => {
    const slotTime = localTime(e.dt, forecast.city.timezone, timeFmt, locale);
    const desc = e.weather[0]?.description ?? '';
    const temp = Math.round(e.main.temp);
    const rain = Math.round(e.pop * 100);
    return `At ${slotTime}, ${temp} degrees Celsius${desc ? `, ${desc}` : ''}, ${rain} percent chance of rain`;
  });
  return `5-day forecast for ${cityName}. Temperatures range from ${minTemp} to ${maxTemp} degrees Celsius. Next updates: ${slotSummaries.join('. ')}.`;
}
