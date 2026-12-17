import type { CityMatch, SavedCity } from '../types';
import { fetchJson } from './fetchJson';

//saves a city to the backend storage

export function saveCity(city: CityMatch): Promise<SavedCity> {
  const { name, state, country, lat, lon } = city;
  return fetchJson<SavedCity>('/api/cities', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, state: state ?? null, country, lat, lon }),
  });
}
