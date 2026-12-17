import { Router } from 'express';
import { fetchWeatherData } from '../functions/fetchWeatherData';
import type { WeatherCache } from '../types';

//this route combines both routes for the weather and the forecast
//these are also combined into one fetch function below

export function weatherDataRoute(endpoint: 'weather' | 'forecast', cache: WeatherCache) {
  const router = Router();

  //define endpoint based on selected city
  router.get(`/${endpoint}`, async (req, res) => {
    const lat = Number(req.query.lat);
    const lon = Number(req.query.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      res.status(400).json({ error: 'Query parameters "lat" and "lon" must be numbers' });
      return;
    }

    //check cached responses first
    const cacheKey = `${endpoint}:${lat.toFixed(4)},${lon.toFixed(4)}`;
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
    const result = await fetchWeatherData(endpoint, lat, lon, apiKey);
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
