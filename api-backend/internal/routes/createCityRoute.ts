import { Router } from 'express';
import type { SavedCities } from '../types';

export function createCityRoute(savedCities: SavedCities) {
  const router = Router();

  //setting up the backend internal api call for the UI to save a city
  router.post('/', (req, res) => {
    //validate required city details and coordinates from request body
    const { name, state, country, lat, lon, notes } = req.body ?? {};
    if (typeof name !== 'string' || !name.trim() || typeof country !== 'string' || !country.trim()) {
      res.status(400).json({ error: '"name" and "country" are required strings' });
      return;
    }
    if (
      typeof lat !== 'number' ||
      typeof lon !== 'number' ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lon)
    ) {
      res.status(400).json({ error: '"lat" and "lon" are required numbers' });
      return;
    }

    //check if a city with these coordinates is already saved
    const existing = savedCities.findByCoords(lat, lon);
    if (existing) {
      res.status(200).json(existing);
      return;
    }

    //save new city to storage and return it
    const saved = savedCities.create({
      name: name.trim(),
      state: typeof state === 'string' && state.trim() ? state.trim() : null,
      country: country.trim(),
      lat,
      lon,
      notes: typeof notes === 'string' && notes.trim() ? notes.trim() : null,
    });
    res.status(201).json(saved);
  });

  return router;
}
