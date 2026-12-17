import { useCallback } from 'react';
import { dateTimeFmt } from '../constants';
import { buildForecastSpeech } from '../functions/buildForecastSpeech';
import { degrees } from '../functions/degrees';
import { getForecast } from '../functions/getForecast';
import { localTime } from '../functions/localTime';
import { weatherIconUrl } from '../functions/weatherIconUrl';
import { useAccessibility } from '../hooks/useAccessibility';
import { useAsync } from '../hooks/useAsync';
import type { ForecastCardProps } from '../types';
import { AsyncContent } from './AsyncContent';
import { SpeakButton } from './SpeakButton';

// 5-day / 3-hourly forecast for the selected city; re-fetches when the coordinates change.
export function ForecastCard({ city }: ForecastCardProps) {
  const { t, lang, locale } = useAccessibility();
  const { lat, lon } = city;
  const load = useCallback(() => getForecast(lat, lon), [lat, lon]);
  const forecast = useAsync(load);

  const spokenText =
    forecast.status === 'success'
      ? buildForecastSpeech(city.name, forecast.data, lang, locale)
      : '';

  return (
    <section className="card card--wide" aria-live="polite">
      <div className="card__header">
        <h2>{t.forecastHeading}</h2>
        <SpeakButton
          id={`forecast-${lat},${lon}`}
          text={spokenText}
          label={`${city.name} ${t.forecastHeading}`}
          disabled={forecast.status !== 'success'}
        />
      </div>
      <AsyncContent state={forecast} loadingText={t.loadingForecast} errorPrefix={t.failedForecast}>
        {(f) => (
          <div className="forecast-scroll">
            <table className="forecast-table">
              <thead>
                <tr>
                  <th scope="col">{t.colLocalTime}</th>
                  <th scope="col"></th>
                  <th scope="col">{t.colConditions}</th>
                  <th scope="col">{t.colTemp}</th>
                  <th scope="col">{t.colFeels}</th>
                  <th scope="col">{t.colRainPct}</th>
                  <th scope="col">{t.colPrecip}</th>
                  <th scope="col">{t.colWind}</th>
                  <th scope="col">{t.colHumidity}</th>
                </tr>
              </thead>
              <tbody>
                {f.list.map((e) => {
                  const cond = e.weather[0];
                  const precip = e.rain?.['3h'] ?? e.snow?.['3h'];
                  return (
                    <tr key={e.dt}>
                      <td>{localTime(e.dt, f.city.timezone, dateTimeFmt, locale)}</td>
                      <td>{cond && <img src={weatherIconUrl(cond.icon)} alt="" width={32} height={32} />}</td>
                      <td>{cond?.description ?? '—'}</td>
                      <td>{degrees(e.main.temp)}</td>
                      <td>{degrees(e.main.feels_like)}</td>
                      <td>{Math.round(e.pop * 100)}%</td>
                      <td>{precip !== undefined ? `${precip} mm` : '—'}</td>
                      <td>{e.wind.speed} m/s</td>
                      <td>{e.main.humidity}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </AsyncContent>
    </section>
  );
}
