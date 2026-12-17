import path from 'node:path';

export const DEFAULT_DB_PATH = path.resolve(import.meta.dirname, '../database.db');

//sql statements used by the saved-cities sqlite store

export const CREATE_CITIES_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS cities (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT    NOT NULL,
    state      TEXT,
    country    TEXT    NOT NULL,
    lat        REAL    NOT NULL,
    lon        REAL    NOT NULL,
    notes      TEXT,
    created_at TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT    NOT NULL DEFAULT (datetime('now')),
    UNIQUE (lat, lon)
  )
`;

export const CITIES_TABLE_INFO_SQL = 'PRAGMA table_info(cities)';

export const ADD_NOTES_COLUMN_SQL = 'ALTER TABLE cities ADD COLUMN notes TEXT';

const CITY_COLUMNS = 'id, name, state, country, lat, lon, notes, created_at, updated_at';

export const LIST_CITIES_SQL = `
  SELECT ${CITY_COLUMNS}
  FROM cities
  ORDER BY name COLLATE NOCASE, country COLLATE NOCASE
`;

export const FIND_CITY_BY_ID_SQL = `
  SELECT ${CITY_COLUMNS}
  FROM cities
  WHERE id = ?
`;

export const FIND_CITY_BY_COORDS_SQL = `
  SELECT ${CITY_COLUMNS}
  FROM cities
  WHERE lat = ? AND lon = ?
`;

export const INSERT_CITY_SQL = `
  INSERT INTO cities (name, state, country, lat, lon, notes, created_at, updated_at)
  VALUES (@name, @state, @country, @lat, @lon, @notes, @now, @now)
`;

export const UPDATE_CITY_NOTES_SQL = 'UPDATE cities SET notes = ?, updated_at = ? WHERE id = ?';

export const DELETE_CITY_SQL = 'DELETE FROM cities WHERE id = ?';
