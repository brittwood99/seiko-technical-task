import { useCallback, useEffect } from 'react';
import { dateTimeFmt, timeFmt } from '../constants';
import { buildWeatherSpeech } from '../functions/buildWeatherSpeech';
import { degrees } from '../functions/degrees';
import { getWeather } from '../functions/getWeather';
import { localTime } from '../functions/localTime';
import { weatherIconUrl } from '../functions/weatherIconUrl';
import { useAccessibility } from '../hooks/useAccessibility';
import { useAsync } from '../hooks/useAsync';
import { useNowSeconds } from '../hooks/useNowSeconds';
import type { WeatherCardProps } from '../types';
import { AsyncContent } from './AsyncContent';
import { SpeakButton } from './SpeakButton';

// Current conditions for the selected city; re-fetches when the coordinates change.
export function WeatherCard({ city, onTimezone }: WeatherCardProps) {
  const { t, lang, locale } = useAccessibility();
  const { lat, lon } = city;
  const load = useCallback(() => getWeather(lat, lon), [lat, lon]);
  const weather = useAsync(load);
  const nowSeconds = useNowSeconds(30_000);

  const timezone = weather.status === 'success' ? weather.data.timezone : null;
  useEffect(() => {
    if (timezone !== null && onTimezone) {
      onTimezone(timezone);
    }
  }, [timezone, onTimezone]);

  const spokenText =
    weather.status === 'success'
      ? buildWeatherSpeech(city.name, weather.data, nowSeconds, lang, locale)
      : '';

  return (
    <section className="card" aria-live="polite">
      <div className="card__header">
        <h2>{t.currentWeatherHeading}</h2>
        <SpeakButton
          id={`weather-${lat},${lon}`}
          text={spokenText}
          label={`${city.name} ${t.currentWeatherHeading}`}
          disabled={weather.status !== 'success'}
        />
      </div>
      <AsyncContent state={weather} loadingText={t.loadingWeather} errorPrefix={t.failedWeather}>
        {(w) => {
          const cond = w.weather[0];
          const tz = w.timezone;
          return (
            <>
              <div className="weather-now">
                {cond && <img src={weatherIconUrl(cond.icon)} alt={cond.description} width={80} height={80} />}
                <div>
                  <div className="weather-now__temp">{degrees(w.main.temp)}</div>
                  <div className="weather-now__desc">{cond?.description ?? '—'}</div>
                </div>
              </div>
              <dl>
                <dt>{t.localTimeLabel}</dt><dd>{localTime(nowSeconds, tz, dateTimeFmt, locale)}</dd>
                <dt>{t.feelsLike}</dt><dd>{degrees(w.main.feels_like)}</dd>
                <dt>{t.minMax}</dt><dd>{degrees(w.main.temp_min)} / {degrees(w.main.temp_max)}</dd>
                <dt>{t.humidity}</dt><dd>{w.main.humidity}%</dd>
                <dt>{t.pressure}</dt><dd>{w.main.pressure} hPa</dd>
                <dt>{t.wind}</dt>
                <dd>
                  {w.wind.speed} m/s ({w.wind.deg}°)
                  {w.wind.gust !== undefined && `, ${t.gusts} ${w.wind.gust} m/s`}
                </dd>
                <dt>{t.cloudCover}</dt><dd>{w.clouds.all}%</dd>
                {w.visibility !== undefined && (<><dt>{t.visibility}</dt><dd>{(w.visibility / 1000).toFixed(1)} km</dd></>)}
                {w.rain?.['1h'] !== undefined && (<><dt>{t.rain1h}</dt><dd>{w.rain['1h']} mm</dd></>)}
                {w.snow?.['1h'] !== undefined && (<><dt>{t.snow1h}</dt><dd>{w.snow['1h']} mm</dd></>)}
                <dt>{t.sunriseSunset}</dt>
                <dd>{localTime(w.sys.sunrise, tz, timeFmt, locale)} / {localTime(w.sys.sunset, tz, timeFmt, locale)}</dd>
                <dt>{t.updated}</dt><dd>{localTime(w.dt, tz, dateTimeFmt, locale)} ({t.localSuffix})</dd>
              </dl>
            </>
          );
        }}
      </AsyncContent>
    </section>
  );
}
