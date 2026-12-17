import type { SavedCity } from '../../types';

export function rowToSavedCity(row: Record<string, unknown>): SavedCity {
  return {
    id: Number(row.id),
    name: String(row.name),
    state: row.state === null || row.state === undefined ? null : String(row.state),
    country: String(row.country),
    lat: Number(row.lat),
    lon: Number(row.lon),
    notes: row.notes === null || row.notes === undefined ? null : String(row.notes),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}
