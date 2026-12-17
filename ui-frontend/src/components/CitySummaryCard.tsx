import { useCallback } from 'react';
import { timeFmt } from '../constants';
import { buildCitySummarySpeech } from '../functions/buildCitySummarySpeech';
import { countryNameFromCode } from '../functions/countryNameFromCode';
import { degrees } from '../functions/degrees';
import { getWeather } from '../functions/getWeather';
import { localTime } from '../functions/localTime';
import { weatherIconUrl } from '../functions/weatherIconUrl';
import { useAccessibility } from '../hooks/useAccessibility';
import { useAsync } from '../hooks/useAsync';
import type { CitySummaryCardProps } from '../types';
import { EditIcon } from './EditIcon';
import { SpeakButton } from './SpeakButton';

export function CitySummaryCard({
  cardId,
  city,
  notes,
  isSelected,
  showSavedBadge,
  nowSeconds,
  onSelect,
  onEdit,
}: CitySummaryCardProps) {
  const { t, lang, locale } = useAccessibility();
  const loadWeather = useCallback(() => getWeather(city.lat, city.lon), [city.lat, city.lon]);
  const weather = useAsync(loadWeather);

  const countryName = countryNameFromCode(city.country, locale);

  const cond = weather.status === 'success' ? weather.data.weather[0] : undefined;
  const formattedLocalTime =
    weather.status === 'success'
      ? localTime(nowSeconds, weather.data.timezone, timeFmt, locale)
      : null;

  const spokenText = buildCitySummarySpeech(
    city.name,
    countryName,
    notes,
    weather.status === 'success' ? weather.data : null,
    formattedLocalTime,
    lang,
  );

  return (
    <article className={isSelected ? 'city-card is-selected' : 'city-card'}>
      <button
        type="button"
        aria-pressed={isSelected}
        className="city-card__select"
        onClick={() => onSelect(city)}
      >
        <div className="city-card__main">
          <div className="city-card__title-row">
            <span className="city-card__name">{city.name}</span>
            {showSavedBadge && <span className="city-card__saved-tag">{t.savedBadge}</span>}
          </div>
          {notes && <p className="city-card__note">{notes}</p>}
          <span className="city-card__meta">
            {[city.state, countryName, city.country].filter(Boolean).join(' · ')}
          </span>
          {formattedLocalTime && (
            <time className="city-card__time" aria-label={`${t.localTimeLabel}: ${city.name}`}>
              {formattedLocalTime} {t.localSuffix}
            </time>
          )}
        </div>

        <div className="city-card__right">
          {weather.status === 'loading' ? (
            <span className="card-inline-status">{t.loadingShort}</span>
          ) : weather.status === 'error' ? (
            <span className="card-inline-status">{t.weatherUnavailableShort}</span>
          ) : (
            <div className="city-card__weather">
              {cond && (
                <img src={weatherIconUrl(cond.icon)} alt="" width={34} height={34} />
              )}
              <div className="city-card__temp-col">
                <strong className="city-card__temp">{degrees(weather.data.main.temp)}</strong>
                <span className="city-card__desc">{cond?.description ?? '—'}</span>
              </div>
            </div>
          )}
        </div>
      </button>

      <div className="city-card__side-actions">
        <SpeakButton compact id={cardId} text={spokenText} label={city.name} />
        {onEdit && (
          <button
            type="button"
            className="city-card__edit-btn"
            aria-label={t.editOrDeleteAria(city.name)}
            title={t.editBtn}
            onClick={onEdit}
          >
            <EditIcon />
          </button>
        )}
      </div>
    </article>
  );
}
