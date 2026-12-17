import { Router } from 'express';
import { sqliteSavedCities } from './functions/storage/sqliteSavedCities';
import { createCityRoute } from './routes/createCityRoute';
import { deleteCityRoute } from './routes/deleteCityRoute';
import { listCitiesRoute } from './routes/listCitiesRoute';
import { updateCityRoute } from './routes/updateCityRoute';
import type { SavedCities } from './types';

export type { CreateCityInput, SavedCities, SavedCity } from './types';

//entry point for internal saved-cities routes backed by SQLite
export default function internalRoutes(savedCities: SavedCities = sqliteSavedCities()) {
  const router = Router();

  router.use(listCitiesRoute(savedCities));
  router.use(createCityRoute(savedCities));
  router.use(updateCityRoute(savedCities));
  router.use(deleteCityRoute(savedCities));

  return router;
}
