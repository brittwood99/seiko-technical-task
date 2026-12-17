import { Router } from 'express';
import { COUNTRY_CODE_PATTERN, COUNTRY_HTTP_CACHE_CONTROL } from '../constants';
import type { CountryCache } from '../types';
import { fetchCountryData } from './fetchCountryData';

export function countryRoute(cache: CountryCache) {
  const router = Router();

  //setting up the backend external api call for the UI to reference
  router.get('/country', async (req, res) => {
    const code = typeof req.query.code === 'string' ? req.query.code.trim().toUpperCase() : '';
    if (!COUNTRY_CODE_PATTERN.test(code)) {
      res.status(400).json({ error: 'Query parameter "code" must be a 2-letter ISO country code' });
      return;
    }

    //check cached codes first
    const cached = cache.get(code);
    if (cached) {
      res.set('Cache-Control', COUNTRY_HTTP_CACHE_CONTROL);
      res.json(cached);
      return;
    }

    //get api key from .env file stored locally only inside /backend-api folder.
    const apiKey = process.env.REST_COUNTRIES_KEY;
    if (!apiKey) {
      res.status(500).json({ error: 'REST_COUNTRIES_KEY is not configured' });
      return;
    }

    //fetch api data using fetch function
    const result = await fetchCountryData(code, apiKey);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    //save result to cache
    cache.set(code, result.data);
    res.set('Cache-Control', COUNTRY_HTTP_CACHE_CONTROL);
    res.json(result.data);
  });

  return router;
}
