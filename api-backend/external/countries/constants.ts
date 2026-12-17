//country api constants
export const REST_COUNTRIES_URL = 'https://restcountries.com/countries/v5';
export const REST_COUNTRIES_RESPONSE_FIELDS =
  'names.common,names.official,codes.alpha_2,codes.alpha_3,capitals,region,subregion,flag.url_svg,flag.url_png,currencies';
export const COUNTRY_CODE_PATTERN = /^[A-Z]{2}$/;

//cache constants
export const COUNTRY_CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
export const COUNTRY_HTTP_CACHE_CONTROL = 'public, max-age=86400';