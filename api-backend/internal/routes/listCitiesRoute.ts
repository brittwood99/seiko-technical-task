import { Router } from 'express';
import type { SavedCities } from '../types';

export function listCitiesRoute(savedCities: SavedCities) {
  const router = Router();

  //setting up the backend internal api call for the UI to get all saved cities
  router.get('/', (_req, res) => {
    res.json(savedCities.list());
  });

  return router;
}
