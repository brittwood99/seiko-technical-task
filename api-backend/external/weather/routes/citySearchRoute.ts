import { Router } from 'express';
import { searchCitiesFromApi } from '../functions/searchCitiesFromApi';
import type { WeatherCache } from '../types';

export function citySearchRoute(cache: WeatherCache) {
  const router = Router();

  //setting up the backend external api call for the UI to reference
  router.get('/city-search', async (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    if (!q) {
      res.status(400).json({ error: 'Query parameter "q" is required' });
      return;
    }

    //check cached searches first
    const cacheKey = `city-search:${q.toLowerCase()}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      res.json(cached);
      return;
    }

    //get api key from .env file stored locally only inside /api-backend folder.
    const apiKey = process.env.OPEN_WEATHER_KEY;
    if (!apiKey) {
      res.status(500).json({ error: 'OPEN_WEATHER_KEY is not configured' });
      return;
    }

    //fetch api data using fetch function
    const result = await searchCitiesFromApi(q, apiKey);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    //save result to cache
    cache.set(cacheKey, result.data);
    res.json(result.data);
  });

  return router;
}
