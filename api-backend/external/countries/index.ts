import { Router } from 'express';
import { countryCache } from './functions/countryCache';
import { countryRoute } from './functions/countryRoute';
import type { CountryCache } from './types';

export type { CountryCache, CountryLookupResult, CountryPayload } from './types';

//entry point for country routes
export default function countryRoutes(cache: CountryCache = countryCache()) {
  const router = Router();
  router.use(countryRoute(cache));
  return router;
}
