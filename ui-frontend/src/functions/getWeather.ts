import type { CurrentWeather } from '../types';
import { coords } from './coords';
import { fetchJson } from './fetchJson';

//fetches current weather conditions for a city's coordinates

export function getWeather(lat: number, lon: number): Promise<CurrentWeather> {
  return fetchJson<CurrentWeather>(`/api/weather?${coords(lat, lon)}`);
}
