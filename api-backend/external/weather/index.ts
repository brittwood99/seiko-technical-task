import { Router } from 'express';
import { weatherCache } from './functions/weatherCache';
import { citySearchRoute } from './routes/citySearchRoute';
import { weatherDataRoute } from './routes/weatherDataRoute';
import type { WeatherCache } from './types';

export type { CityMatchPayload, WeatherCache, WeatherLookupResult } from './types';

//entry point for weather routes (city search, current weather, 5-day forecast)
export default function weatherRoutes(cache: WeatherCache = weatherCache()) {
  const router = Router();

  router.use(citySearchRoute(cache));
  router.use(weatherDataRoute('weather', cache));
  router.use(weatherDataRoute('forecast', cache));

  return router;
}
