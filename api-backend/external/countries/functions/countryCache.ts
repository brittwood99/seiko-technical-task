import { COUNTRY_CACHE_TTL_MS } from '../constants';
import type { CountryCache, CountryCacheEntry } from '../types';

//a function to save cached countries to limit the amount of calls to the API due to a tight monthly limit

export function countryCache(): CountryCache {

  //create new entries map
  const entries = new Map<string, CountryCacheEntry>();

  return {
    //see if code is in the cached map, return entry if it is and has not expired, null if not.
    get(code) {
      const entry = entries.get(code);
      if (entry && Date.now() - entry.cachedAt < COUNTRY_CACHE_TTL_MS) {
        return entry.data;
      }
      return null;
    },

    //if not in the map, add new entry to the map for it to become cached.
    set(code, data) {
      entries.set(code, { data, cachedAt: Date.now() });
    },
  };
}
