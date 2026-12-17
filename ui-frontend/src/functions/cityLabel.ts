import type { CityMatch } from '../types';

//formats a city's name, optional state, and country code as a single display label

export function cityLabel(c: CityMatch): string {
  return [c.name, c.state, c.country].filter(Boolean).join(', ');
}
