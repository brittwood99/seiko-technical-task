import { useCallback, useReducer } from 'react';
import { getSavedCities } from '../functions/getSavedCities';
import type { SavedCityWithNotes } from '../types';
import { useAsync } from './useAsync';

//loads saved cities from the backend and provides a trigger to refresh the list after edits

export function useSavedCities() {
  //bumping savedVersion gives useAsync a new loader identity so it re-fetches
  const [savedVersion, refreshSaved] = useReducer((n: number) => n + 1, 0);

  const loadSaved = useCallback(() => {
    void savedVersion;
    return getSavedCities();
  }, [savedVersion]);

  const saved = useAsync(loadSaved);
  const savedList = (saved.status === 'success' ? saved.data : []) as SavedCityWithNotes[];

  return { saved, savedList, refreshSaved };
}
