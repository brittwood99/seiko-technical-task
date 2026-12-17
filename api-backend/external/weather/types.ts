//result payload for city search matches used in the UI
export interface CityMatchPayload {
  name: string;
  state?: string;
  country: string;
  lat: number;
  lon: number;
}

//inside the cache map
export interface WeatherCacheEntry {
  data: unknown;
  cachedAt: number;
}

//contract that weatherCache implements and weather routes expect
export interface WeatherCache {
  get(key: string): unknown | null;
  set(key: string, data: unknown): void;
}

//return shape from fetchWeatherData and searchCitiesFromApi
export type WeatherLookupResult<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; status: number; error: string };
