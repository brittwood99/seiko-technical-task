import { WEATHER_CACHE_TTL_MS } from '../constants';
import type { WeatherCache, WeatherCacheEntry } from '../types';

//a function to save cached weather responses to limit repeated calls to the API

export function weatherCache(): WeatherCache {

  //create new entries map
  const entries = new Map<string, WeatherCacheEntry>();

  return {
    //see if key is in the cached map, return entry if it is and has not expired, null if not.
    get(key) {
      const entry = entries.get(key);
      if (entry && Date.now() - entry.cachedAt < WEATHER_CACHE_TTL_MS) {
        return entry.data;
      }
      return null;
    },

    //if not in the map, add new entry to the map for it to become cached.
    set(key, data) {
      entries.set(key, { data, cachedAt: Date.now() });
    },
  };
}
