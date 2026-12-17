//inside the cache map
export interface CountryCacheEntry {
  data: CountryPayload;
  cachedAt: number;
}

//contract that countryCache implements and countryRoute expects
export interface CountryCache {
  get(code: string): CountryPayload | null;
  set(code: string, data: CountryPayload): void;
}

//return shape from fetchCountryData
export type CountryLookupResult =
  | { ok: true; data: CountryPayload }
  | { ok: false; status: number; error: string };

//result payload to use in the UI
export interface CountryPayload {
  names?: { common?: string; official?: string };
  codes?: { alpha_2?: string; alpha_3?: string };
  capitals?: Array<{ name: string }>;
  region?: string;
  subregion?: string;
  flag?: { url_svg?: string; url_png?: string };
  currencies?: Array<{ code: string; name: string; symbol: string }>;
}

