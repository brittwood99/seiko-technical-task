//saved city record returned by storage and used in the UI
export interface SavedCity {
  id: number;
  name: string;
  state: string | null;
  country: string;
  lat: number;
  lon: number;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

//input shape expected when saving a new city
export interface CreateCityInput {
  name: string;
  state: string | null;
  country: string;
  lat: number;
  lon: number;
  notes: string | null;
}

//raw sqlite row for the cities table before it is converted into a SavedCity
export type CityRow = Record<string, unknown>;

//shape of a row returned by PRAGMA table_info
export interface TableColumn {
  name: string;
}

//contract that sqliteSavedCities implements and internal routes expect
export interface SavedCities {
  list(): SavedCity[];
  findByCoords(lat: number, lon: number): SavedCity | undefined;
  create(input: CreateCityInput): SavedCity;
  updateNotes(id: number, notes: string | null): SavedCity | null;
  remove(id: number): boolean;
}
