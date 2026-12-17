import { useCallback } from 'react';
import { buildCountrySpeech } from '../functions/buildCountrySpeech';
import { getCountry } from '../functions/getCountry';
import { orDash } from '../functions/orDash';
import { useAccessibility } from '../hooks/useAccessibility';
import { useAsync } from '../hooks/useAsync';
import type { CountryCardProps } from '../types';
import { AsyncContent } from './AsyncContent';
import { SpeakButton } from './SpeakButton';

// Country info for the selected city's ISO alpha-2 code; re-fetches when the code changes.
export function CountryCard({ alpha2 }: CountryCardProps) {
  const { t, lang } = useAccessibility();
  const load = useCallback(() => getCountry(alpha2), [alpha2]);
  const country = useAsync(load);

  const spokenText =
    country.status === 'success' ? buildCountrySpeech(country.data, alpha2, lang) : '';

  return (
    <section className="card" aria-live="polite">
      <div className="card__header">
        <h2>{t.countryHeading}</h2>
        <SpeakButton
          id={`country-${alpha2}`}
          text={spokenText}
          label={t.countryHeading}
          disabled={country.status !== 'success'}
        />
      </div>
      <AsyncContent state={country} loadingText={t.loadingCountry} errorPrefix={t.failedCountry}>
        {(c) => {
          const currencies = c.currencies ?? [];
          const capitals = (c.capitals ?? []).map((cap) => cap.name);
          const flagUrl = c.flag?.url_svg ?? c.flag?.url_png;
          return (
            <>
              <h3 className="country-title">
                {flagUrl && (
                  <img
                    className="country-flag"
                    src={flagUrl}
                    alt=""
                    width={30}
                    height={20}
                  />
                )}
                <span>{orDash(c.names?.common)}</span>
              </h3>
              <dl>
                <dt>{t.officialName}</dt><dd>{orDash(c.names?.official)}</dd>
                <dt>{t.isoAlpha2}</dt><dd>{orDash(c.codes?.alpha_2)}</dd>
                <dt>{t.isoAlpha3}</dt><dd>{orDash(c.codes?.alpha_3)}</dd>
                <dt>{t.capital}</dt><dd>{capitals.length ? capitals.join(', ') : '—'}</dd>
                <dt>{t.region}</dt><dd>{[c.region, c.subregion].filter(Boolean).join(' / ') || '—'}</dd>
                <dt>{currencies.length === 1 ? t.currency : t.currencies}</dt>
                <dd>
                  {currencies.length === 0 ? '—' : (
                    <ul>
                      {currencies.map((cur) => (
                        <li key={cur.code}>{cur.name} ({cur.code}{cur.symbol ? `, ${cur.symbol}` : ''})</li>
                      ))}
                    </ul>
                  )}
                </dd>
              </dl>
            </>
          );
        }}
      </AsyncContent>
    </section>
  );
}
