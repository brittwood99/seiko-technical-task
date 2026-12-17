import type { CityMatch } from '../types';

//checks whether two city objects refer to the same coordinates

export function sameCity(a: CityMatch, b: CityMatch): boolean {
  return a.lat === b.lat && a.lon === b.lon;
}
