import { dateOnlyFmt, timeFmt } from '../constants';
import { buildSelectedCitySpeech } from '../functions/buildSelectedCitySpeech';
import { localTime } from '../functions/localTime';
import { useAccessibility } from '../hooks/useAccessibility';
import type { SelectedCityDetailProps } from '../types';
import { CountryCard } from './CountryCard';
import { EditIcon } from './EditIcon';
import { FlipClock } from './FlipClock';
import { ForecastCard } from './ForecastCard';
import { SaveCityButton } from './SaveCityButton';
import { SpeakButton } from './SpeakButton';
import { WeatherCard } from './WeatherCard';

export function SelectedCityDetail({
  selected,
  selectedSaved,
  activeTimezone,
  nowSeconds,
  headingRef,
  onTimezone,
  onEditCity,
  onSaved,
}: SelectedCityDetailProps) {
  const { t, lang, locale } = useAccessibility();

  if (!selected) {
    return (
      <section className="city-detail" aria-label={t.selectedCityDetailsLabel}>
        <div className="city-detail__placeholder">
          <p>{t.selectCityPrompt}</p>
          <SpeakButton
            id="prompt-select-city"
            text={t.selectCityPrompt}
            label={t.selectedCityDetailsLabel}
          />
        </div>
      </section>
    );
  }

  const selectedKey = `${selected.lat},${selected.lon}`;
  const dateText =
    activeTimezone !== null ? localTime(nowSeconds, activeTimezone, dateOnlyFmt, locale) : null;
  const timeText =
    activeTimezone !== null ? localTime(nowSeconds, activeTimezone, timeFmt, locale) : null;

  const spokenSummary = buildSelectedCitySpeech(
    selected.name,
    selectedSaved?.notes,
    timeText,
    dateText,
    lang,
  );

  return (
    <section className="city-detail" aria-label={t.selectedCityDetailsLabel}>
      <div className="selected-city">
        <div className="selected-bar">
          <div className="selected-bar__left">
            <SpeakButton
              id={`selected-bar-${selectedKey}`}
              label={selected.name}
              text={spokenSummary}
            />
            <div className="selected-bar__heading">
              <h2 ref={headingRef} tabIndex={-1}>
                {selected.name}
              </h2>
              {selectedSaved?.notes && (
                <p className="selected-bar__note">{selectedSaved.notes}</p>
              )}
            </div>
          </div>

          {activeTimezone !== null && (
            <div className="selected-bar__clock">
              <FlipClock
                size="large"
                unixSeconds={nowSeconds}
                timezoneOffset={activeTimezone}
                ariaLabel={`${t.localTimeLabel}: ${selected.name}`}
                dateLabel={dateText ?? undefined}
              />
            </div>
          )}

          <div className="selected-bar__actions">
            {selectedSaved ? (
              <button
                type="button"
                className="dialog-btn dialog-btn--icon"
                aria-label={t.editOrDeleteAria(selectedSaved.name)}
                title={t.editBtn}
                onClick={() => onEditCity(selectedSaved)}
              >
                <EditIcon />
              </button>
            ) : (
              <SaveCityButton city={selected} onSaved={onSaved} />
            )}
          </div>
        </div>

        <div className="cards">
          <CountryCard alpha2={selected.country} />
          <WeatherCard city={selected} onTimezone={onTimezone} />
          <ForecastCard city={selected} />
        </div>
      </div>
    </section>
  );
}
