import { useCallback, useId, useRef, useState, type FormEvent } from 'react';
import { sameCity } from '../functions/sameCity';
import { searchCities } from '../functions/searchCities';
import { useAccessibility } from '../hooks/useAccessibility';
import { useAsync } from '../hooks/useAsync';
import type { CityStripProps, SavedCityWithNotes } from '../types';
import { AsyncContent } from './AsyncContent';
import { CitySummaryCard } from './CitySummaryCard';
import { SpeakButton } from './SpeakButton';

export function CityStrip({
  saved,
  savedList,
  selected,
  nowSeconds,
  stripOpen,
  onStripOpenChange,
  onSelectCity,
  onEditCity,
}: CityStripProps) {
  const { t } = useAccessibility();
  const searchInputId = useId();
  const stripContentId = useId();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [activeTab, setActiveTab] = useState<'saved' | 'search'>('saved');

  const loadSearch = useCallback(
    () => (submitted ? searchCities(submitted) : Promise.resolve([])),
    [submitted],
  );
  const results = useAsync(loadSearch);

  const searchCount = submitted && results.status === 'success' ? results.data.length : null;
  const hasSearch = submitted.length > 0;
  const savedExpanded = activeTab === 'saved' && stripOpen;
  const searchExpanded = activeTab === 'search' && stripOpen;

  function handleTabClick(tab: 'saved' | 'search') {
    let willOpenSearch = false;
    if (activeTab === tab) {
      const nextOpen = !stripOpen;
      onStripOpenChange(nextOpen);
      willOpenSearch = tab === 'search' && nextOpen;
    } else {
      setActiveTab(tab);
      onStripOpenChange(true);
      willOpenSearch = tab === 'search';
    }
    if (willOpenSearch) {
      window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      setSubmitted(trimmed);
      setActiveTab('search');
      onStripOpenChange(true);
    }
  }

  return (
    <section className="city-strip" aria-label={t.savedAndSearchLabel}>
      <div className="city-strip__controls">
        <div className="segmented-toggle" role="group" aria-label={t.switchListsLabel}>
          <button
            type="button"
            aria-expanded={savedExpanded}
            aria-controls={stripContentId}
            className={
              activeTab === 'saved'
                ? stripOpen
                  ? 'segmented-toggle__btn is-active'
                  : 'segmented-toggle__btn is-remembered'
                : 'segmented-toggle__btn'
            }
            onClick={() => handleTabClick('saved')}
          >
            <span>
              {t.savedTab}
              {saved.status === 'success' ? ` (${savedList.length})` : ''}
            </span>
            <span className="segmented-toggle__chevron" aria-hidden="true">
              {savedExpanded ? '▴' : '▾'}
            </span>
          </button>
          <button
            type="button"
            aria-expanded={searchExpanded}
            aria-controls={stripContentId}
            className={
              activeTab === 'search'
                ? stripOpen
                  ? 'segmented-toggle__btn is-active'
                  : 'segmented-toggle__btn is-remembered'
                : 'segmented-toggle__btn'
            }
            onClick={() => handleTabClick('search')}
          >
            <span>
              {t.searchTab}
              {searchCount !== null ? ` (${searchCount})` : ''}
            </span>
            <span className="segmented-toggle__chevron" aria-hidden="true">
              {searchExpanded ? '▴' : '▾'}
            </span>
          </button>
        </div>
      </div>

      {stripOpen && (
        <div id={stripContentId} className="city-strip__panel">
          {activeTab === 'search' ? (
            <div className="search-panel">
              <form onSubmit={handleSubmit} className="inline-search" role="search">
                <label htmlFor={searchInputId} className="visually-hidden">
                  {t.findNewCity}
                </label>
                <div className="inline-search__controls">
                  <input
                    ref={searchInputRef}
                    id={searchInputId}
                    type="search"
                    value={query}
                    onChange={(e) => {
                      const next = e.target.value;
                      setQuery(next);
                      if (next.trim() === '') {
                        setSubmitted('');
                      }
                    }}
                    placeholder={t.searchPlaceholder}
                    required
                  />
                  <button type="submit" className="inline-search__submit">
                    {t.searchBtn}
                  </button>
                </div>
              </form>

              <div aria-live="polite">
                {!hasSearch ? (
                  <div className="city-strip__empty">
                    <p>{t.searchEmptyPrompt}</p>
                    <SpeakButton
                      id="prompt-search-empty"
                      text={t.searchEmptyPrompt}
                      label={t.searchTab}
                    />
                  </div>
                ) : (
                  <AsyncContent
                    state={results}
                    loadingText={t.searchingFor(submitted)}
                    errorPrefix={t.searchFailed}
                  >
                    {(cities) => {
                      if (cities.length === 0) {
                        const noResultsText = t.noCitiesFound(submitted);
                        return (
                          <div className="city-strip__empty">
                            <p>{noResultsText}</p>
                            <SpeakButton
                              id="prompt-search-no-results"
                              text={noResultsText}
                              label={t.searchTab}
                            />
                          </div>
                        );
                      }
                      return (
                        <>
                          <p className="visually-hidden" role="status">
                            {t.searchResultsAnnounce(cities.length, submitted)}
                          </p>
                          <ul className="city-strip__grid">
                            {cities.map((city) => {
                              const isCitySelected =
                                selected !== null && sameCity(selected, city);
                              const isCitySaved = savedList.some((c) => sameCity(c, city));
                              const key = `${city.lat},${city.lon}`;
                              return (
                                <li key={key}>
                                  <CitySummaryCard
                                    cardId={`search-card-${key}`}
                                    city={city}
                                    isSelected={isCitySelected}
                                    showSavedBadge={isCitySaved}
                                    nowSeconds={nowSeconds}
                                    onSelect={onSelectCity}
                                  />
                                </li>
                              );
                            })}
                          </ul>
                        </>
                      );
                    }}
                  </AsyncContent>
                )}
              </div>
            </div>
          ) : (
            <AsyncContent
              state={saved}
              loadingText={t.loadingSaved}
              errorPrefix={t.failedSaved}
            >
              {(cities) => {
                const savedCities = cities as SavedCityWithNotes[];
                if (savedCities.length === 0) {
                  return (
                    <div className="city-strip__empty">
                      <p>{t.noSavedYet}</p>
                      <SpeakButton
                        id="prompt-saved-empty"
                        text={t.noSavedYet}
                        label={t.savedTab}
                      />
                    </div>
                  );
                }
                return (
                  <ul className="city-strip__grid">
                    {savedCities.map((city) => {
                      const isCitySelected = selected !== null && sameCity(selected, city);
                      return (
                        <li key={city.id}>
                          <CitySummaryCard
                            cardId={`saved-card-${city.id}`}
                            city={city}
                            notes={city.notes}
                            isSelected={isCitySelected}
                            nowSeconds={nowSeconds}
                            onSelect={onSelectCity}
                            onEdit={() => onEditCity(city)}
                          />
                        </li>
                      );
                    })}
                  </ul>
                );
              }}
            </AsyncContent>
          )}
        </div>
      )}
    </section>
  );
}
