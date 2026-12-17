import { DatabaseSync } from 'node:sqlite';
import { DEFAULT_DB_PATH } from '../../constants';
import type { SavedCities } from '../../types';
import { nowTimestamp } from '../nowTimestamp';
import { rowToSavedCity } from './rowToSavedCity';

//saves cities into local sql database
// Persistent SQLite implementation of SavedCities using Node's built-in node:sqlite.
export function sqliteSavedCities(dbPath: string = DEFAULT_DB_PATH): SavedCities {
  const db = new DatabaseSync(dbPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS cities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      state TEXT,
      country TEXT NOT NULL,
      lat REAL NOT NULL,
      lon REAL NOT NULL,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(lat, lon)
    )
  `);

  // Ensure older database.db files created before event notes gain the notes column cleanly.
  const columns = db.prepare('PRAGMA table_info(cities)').all() as Array<{ name: string }>;
  if (!columns.some((col) => col.name === 'notes')) {
    db.exec('ALTER TABLE cities ADD COLUMN notes TEXT');
  }

  const selectAllStmt = db.prepare(
    `SELECT id, name, state, country, lat, lon, notes, created_at, updated_at
     FROM cities
     ORDER BY name COLLATE NOCASE, country COLLATE NOCASE`,
  );
  const selectByIdStmt = db.prepare(
    `SELECT id, name, state, country, lat, lon, notes, created_at, updated_at
     FROM cities
     WHERE id = ?`,
  );
  const selectByCoordsStmt = db.prepare(
    `SELECT id, name, state, country, lat, lon, notes, created_at, updated_at
     FROM cities
     WHERE lat = ? AND lon = ?`,
  );
  const insertStmt = db.prepare(
    `INSERT INTO cities (name, state, country, lat, lon, notes, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  const updateNotesStmt = db.prepare(
    `UPDATE cities
     SET notes = ?, updated_at = ?
     WHERE id = ?`,
  );
  const deleteStmt = db.prepare('DELETE FROM cities WHERE id = ?');

  return {
    list() {
      const rows = selectAllStmt.all() as Array<Record<string, unknown>>;
      return rows.map(rowToSavedCity);
    },

    findByCoords(lat, lon) {
      const row = selectByCoordsStmt.get(lat, lon) as Record<string, unknown> | undefined;
      return row ? rowToSavedCity(row) : undefined;
    },

    create(input) {
      const now = nowTimestamp();
      const result = insertStmt.run(
        input.name,
        input.state,
        input.country,
        input.lat,
        input.lon,
        input.notes,
        now,
        now,
      );
      const inserted = selectByIdStmt.get(Number(result.lastInsertRowid)) as Record<
        string,
        unknown
      >;
      return rowToSavedCity(inserted);
    },

    updateNotes(id, notes) {
      const result = updateNotesStmt.run(notes, nowTimestamp(), id);
      if (Number(result.changes) === 0) return null;
      const updated = selectByIdStmt.get(id) as Record<string, unknown> | undefined;
      return updated ? rowToSavedCity(updated) : null;
    },

    remove(id) {
      const result = deleteStmt.run(id);
      return Number(result.changes) > 0;
    },
  };
}
