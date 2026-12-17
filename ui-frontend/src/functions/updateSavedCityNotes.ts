import type { SavedCityWithNotes } from '../types';
import { fetchJson } from './fetchJson';

//updates the event notes for a saved city on the backend

export function updateSavedCityNotes(
  id: number,
  notes: string | null,
): Promise<SavedCityWithNotes> {
  return fetchJson<SavedCityWithNotes>(`/api/cities/${encodeURIComponent(String(id))}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ notes }),
  });
}
