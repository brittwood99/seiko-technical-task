import type { Country, Language } from '../types';

//builds spoken country-details text for read-aloud in English or Japanese

export function buildCountrySpeech(country: Country, alpha2: string, lang: Language): string {
  const common = country.names?.common || alpha2;
  const official = country.names?.official;
  const iso2 = country.codes?.alpha_2;
  const iso3 = country.codes?.alpha_3;
  const capitals = (country.capitals ?? []).map((cap) => cap.name).filter(Boolean);
  const region = [country.region, country.subregion].filter(Boolean).join(', ');
  const currencies = (country.currencies ?? []).map((cur) => `${cur.name} (${cur.code})`);

  if (lang === 'ja') {
    const parts = [`国情報。${common}。`];
    if (official) parts.push(`正式名称は${official}。`);
    if (iso2 || iso3) parts.push(`ISOコードは${[iso2, iso3].filter(Boolean).join('、')}。`);
    if (capitals.length) parts.push(`首都は${capitals.join('、')}。`);
    if (region) parts.push(`地域は${region}。`);
    if (currencies.length) parts.push(`通貨は${currencies.join('、')}。`);
    return parts.join(' ');
  }

  const parts = [`Country: ${common}.`];
  if (official) parts.push(`Official name: ${official}.`);
  if (iso2 || iso3) parts.push(`ISO codes: ${[iso2, iso3].filter(Boolean).join(' and ')}.`);
  if (capitals.length) parts.push(`Capital: ${capitals.join(', ')}.`);
  if (region) parts.push(`Region: ${region}.`);
  if (currencies.length) parts.push(`Currency: ${currencies.join(', ')}.`);
  return parts.join(' ');
}
