import type { Forecast } from '../types';
import { coords } from './coords';
import { fetchJson } from './fetchJson';

//fetches the 5-day / 3-hourly forecast for a city's coordinates

export function getForecast(lat: number, lon: number): Promise<Forecast> {
  return fetchJson<Forecast>(`/api/forecast?${coords(lat, lon)}`);
}
