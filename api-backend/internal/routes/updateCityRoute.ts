import { Router } from 'express';
import { parseCityId } from '../functions/parseCityId';
import type { SavedCities } from '../types';

export function updateCityRoute(savedCities: SavedCities) {
  const router = Router();

  //setting up the backend internal api call for the UI to update notes on a saved city
  router.patch('/:id', (req, res) => {
    
    //validate city id from url
    const id = parseCityId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: 'City "id" must be a positive integer' });
      return;
    }

    //validate notes field from request body
    const { notes } = req.body ?? {};
    if (notes !== null && notes !== undefined && typeof notes !== 'string') {
      res.status(400).json({ error: '"notes" must be a string or null' });
      return;
    }

    //save updated notes to storage
    const normalizedNotes = typeof notes === 'string' && notes.trim() ? notes.trim() : null;
    const updated = savedCities.updateNotes(id, normalizedNotes);
    if (!updated) {
      res.status(404).json({ error: `No saved city found with id ${id}` });
      return;
    }

    res.status(200).json(updated);
  });

  return router;
}
