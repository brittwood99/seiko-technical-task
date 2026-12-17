import type { CityRow, SavedCity } from '../../types';

//converts a raw sqlite row into a typed SavedCity, normalising missing values to null
const text = (value: unknown) => (value === null || value === undefined ? null : String(value));

export function rowToSavedCity(row: CityRow): SavedCity {
  return {
    id: Number(row.id),
    name: String(row.name),
    state: text(row.state),
    country: String(row.country),
    lat: Number(row.lat),
    lon: Number(row.lon),
    notes: text(row.notes),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}
