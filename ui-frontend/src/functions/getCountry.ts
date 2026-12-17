import type { Country } from '../types';
import { fetchJson } from './fetchJson';

//fetches full country information from the backend by 2-letter ISO code

export function getCountry(alpha2: string): Promise<Country> {
  return fetchJson<Country>(`/api/country?${new URLSearchParams({ code: alpha2 })}`);
}
