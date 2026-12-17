import type { SavedCity } from '../types';
import { fetchJson } from './fetchJson';

//fetches all saved cities from the backend

export function getSavedCities(): Promise<SavedCity[]> {
  return fetchJson<SavedCity[]>('/api/cities');
}
