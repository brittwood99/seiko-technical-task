import { CITY_SEARCH_LIMIT, OPEN_WEATHER_GEO_URL } from '../constants';
import type { CityMatchPayload, WeatherLookupResult } from '../types';

//this function takes the search term from the user to return a list of 5 possible cities

export async function searchCitiesFromApi(
  query: string,
  apiKey: string,
): Promise<WeatherLookupResult<CityMatchPayload[]>> {

  //define url and apply search term, limits and authentication
  const url = new URL(OPEN_WEATHER_GEO_URL);
  url.searchParams.set('q', query);
  url.searchParams.set('limit', String(CITY_SEARCH_LIMIT));
  url.searchParams.set('appid', apiKey);

  //attempt api call
  try {
    const upstream = await fetch(url);
    if (!upstream.ok) {
      return {
        ok: false,
        status: 502,
        error: `OpenWeatherMap API responded with ${upstream.status}`,
      };
    }
    //define and shape payload for the UI to use
    const places: CityMatchPayload[] = await upstream.json();
    const trimmed = places.map(({ name, state, country, lat, lon }) => ({
      name,
      state,
      country,
      lat,
      lon,
    }));
    return { ok: true, data: trimmed };
  }

  //api errors
  catch (err) {
    console.error('Failed to search cities:', err);
    return { ok: false, status: 502, error: 'Failed to reach OpenWeatherMap API' };
  }
}
