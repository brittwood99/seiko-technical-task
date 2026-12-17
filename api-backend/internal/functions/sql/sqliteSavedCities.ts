import Database from 'better-sqlite3';
import {
  CREATE_CITIES_TABLE_SQL,
  DEFAULT_DB_PATH,
  DELETE_CITY_SQL,
  FIND_CITY_BY_COORDS_SQL,
  FIND_CITY_BY_ID_SQL,
  INSERT_CITY_SQL,
  LIST_CITIES_SQL,
  UPDATE_CITY_NOTES_SQL,
} from '../../constants';
import type { CityRow, SavedCities } from '../../types';
import { nowTimestamp } from '../nowTimestamp';
import { rowToSavedCity } from './rowToSavedCity';

export function sqliteSavedCities(dbPath: string = DEFAULT_DB_PATH): SavedCities {

  //create database
  const db = new Database(dbPath);
  db.exec(CREATE_CITIES_TABLE_SQL);

  //pre loaded sql commands
  const listAll = db.prepare<[], CityRow>(LIST_CITIES_SQL);
  const findById = db.prepare<[number | bigint], CityRow>(FIND_CITY_BY_ID_SQL);
  const findByCoords = db.prepare<[number, number], CityRow>(FIND_CITY_BY_COORDS_SQL);
  const insert = db.prepare(INSERT_CITY_SQL);
  const updateNotes = db.prepare<[string | null, string, number]>(UPDATE_CITY_NOTES_SQL);
  const remove = db.prepare<[number]>(DELETE_CITY_SQL);

  //used by the internal api routes (savedCities in types)
  return {
    list() {
      return listAll.all().map(rowToSavedCity);
    },

    findByCoords(lat, lon) {
      const row = findByCoords.get(lat, lon);
      return row ? rowToSavedCity(row) : undefined;
    },

    create(input) {
      const result = insert.run({ ...input, now: nowTimestamp() });
      return rowToSavedCity(findById.get(result.lastInsertRowid)!);
    },

    updateNotes(id, notes) {
      if (updateNotes.run(notes, nowTimestamp(), id).changes === 0) return null;
      return rowToSavedCity(findById.get(id)!);
    },

    remove(id) {
      return remove.run(id).changes > 0;
    },
  };
}
