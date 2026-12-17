import { timeFmt } from '../constants';
import type { CurrentWeather, Language } from '../types';
import { localTime } from './localTime';

//builds spoken current-weather text for read-aloud in English or Japanese

export function buildWeatherSpeech(
  cityName: string,
  weather: CurrentWeather,
  nowSeconds: number,
  lang: Language,
  locale: string,
): string {
  const cond = weather.weather[0];
  const currentLocal = localTime(nowSeconds, weather.timezone, timeFmt, locale);
  const temp = Math.round(weather.main.temp);
  const feels = Math.round(weather.main.feels_like);

  if (lang === 'ja') {
    const parts = [
      `${cityName}の現在の天気。`,
      `現地時刻${currentLocal}。`,
      `気温${temp}度${cond?.description ? `、${cond.description}` : ''}。`,
      `体感温度${feels}度。`,
      `湿度${weather.main.humidity}パーセント。`,
      `風速${weather.wind.speed}メートル毎秒。`,
    ];
    if (weather.rain?.['1h'] !== undefined) {
      parts.push(`直近1時間の降水量${weather.rain['1h']}ミリ。`);
    }
    if (weather.snow?.['1h'] !== undefined) {
      parts.push(`直近1時間の降雪量${weather.snow['1h']}ミリ。`);
    }
    return parts.join(' ');
  }

  const parts = [
    `Current weather for ${cityName}.`,
    `Local time ${currentLocal}.`,
    `${temp} degrees Celsius${cond?.description ? `, ${cond.description}` : ''}.`,
    `Feels like ${feels} degrees.`,
    `Humidity ${weather.main.humidity} percent.`,
    `Wind ${weather.wind.speed} meters per second.`,
  ];
  if (weather.rain?.['1h'] !== undefined) {
    parts.push(`Rain in the last hour: ${weather.rain['1h']} millimeters.`);
  }
  if (weather.snow?.['1h'] !== undefined) {
    parts.push(`Snow in the last hour: ${weather.snow['1h']} millimeters.`);
  }
  return parts.join(' ');
}
