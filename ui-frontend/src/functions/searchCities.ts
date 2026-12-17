import type { CityMatch } from '../types';
import { fetchJson } from './fetchJson';

//searches the backend for up to 5 places matching a free-text city name

export function searchCities(q: string): Promise<CityMatch[]> {
  return fetchJson<CityMatch[]>(`/api/city-search?${new URLSearchParams({ q })}`);
}
