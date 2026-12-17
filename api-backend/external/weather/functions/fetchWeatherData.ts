import { OPEN_WEATHER_DATA_URL, OPEN_WEATHER_UNITS } from '../constants';
import type { WeatherLookupResult } from '../types';

//fetches weather data from api
//function controls both current weather and forecast rotues.

export async function fetchWeatherData(
  endpoint: 'weather' | 'forecast',
  lat: number,
  lon: number,
  apiKey: string,
): Promise<WeatherLookupResult> {

  //define api endpoint based on weather or foreacast request
  const url = new URL(`${OPEN_WEATHER_DATA_URL}/${endpoint}`);

  //set api parameters
  url.searchParams.set('lat', String(lat));
  url.searchParams.set('lon', String(lon));
  url.searchParams.set('units', OPEN_WEATHER_UNITS);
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
    return { ok: true, data: await upstream.json() };
  }

  //catch api errors
  catch (err) {
    console.error(`Failed to fetch ${endpoint}:`, err);
    return { ok: false, status: 502, error: 'Failed to reach OpenWeatherMap API' };
  }
}
