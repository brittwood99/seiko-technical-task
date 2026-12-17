import { Router } from 'express';
import { parseCityId } from '../functions/parseCityId';
import type { SavedCities } from '../types';

export function deleteCityRoute(savedCities: SavedCities) {
  const router = Router();

  //setting up the backend internal api call for the UI to delete a saved city
  router.delete('/:id', (req, res) => {
    
    //validate city id from url
    const id = parseCityId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: 'City "id" must be a positive integer' });
      return;
    }

    //remove city from storage if it exists
    if (!savedCities.remove(id)) {
      res.status(404).json({ error: `No saved city found with id ${id}` });
      return;
    }

    res.status(204).end();
  });

  return router;
}
