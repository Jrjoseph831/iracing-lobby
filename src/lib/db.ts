import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "lobbies.db");

let _db: Database.Database | null = null;

function getDb(): Database.Database {
  if (!_db) {
    _db = new Database(DB_PATH);
    _db.pragma("journal_mode = WAL");
    _db.exec(`
      CREATE TABLE IF NOT EXISTS lobbies (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        host_name TEXT NOT NULL,
        lobby_code TEXT NOT NULL,
        description TEXT NOT NULL,
        max_players INTEGER NOT NULL DEFAULT 12,
        current_players INTEGER NOT NULL DEFAULT 1,
        track TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        expires_at TEXT NOT NULL
      )
    `);
    _db.exec(`
      CREATE INDEX IF NOT EXISTS idx_expires_at ON lobbies(expires_at)
    `);
  }
  return _db;
}

export interface Lobby {
  id: number;
  host_name: string;
  lobby_code: string;
  description: string;
  max_players: number;
  current_players: number;
  track: string;
  created_at: string;
  expires_at: string;
}

// Clean up expired lobbies and return active ones
export function getActiveLobbies(): Lobby[] {
  const db = getDb();
  db.prepare("DELETE FROM lobbies WHERE expires_at < datetime('now')").run();
  return db
    .prepare(
      "SELECT * FROM lobbies WHERE expires_at >= datetime('now') ORDER BY created_at DESC"
    )
    .all() as Lobby[];
}

export function createLobby(lobby: {
  host_name: string;
  lobby_code: string;
  description: string;
  max_players: number;
  current_players: number;
  track: string;
  duration_hours: number;
}): Lobby {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO lobbies (host_name, lobby_code, description, max_players, current_players, track, expires_at)
    VALUES (?, ?, ?, ?, ?, ?, datetime('now', '+' || ? || ' hours'))
  `);
  const result = stmt.run(
    lobby.host_name,
    lobby.lobby_code,
    lobby.description,
    lobby.max_players,
    lobby.current_players,
    lobby.track,
    lobby.duration_hours
  );
  return db
    .prepare("SELECT * FROM lobbies WHERE id = ?")
    .get(result.lastInsertRowid) as Lobby;
}

export function deleteLobby(id: number): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM lobbies WHERE id = ?").run(id);
  return result.changes > 0;
}

export function getLobbyCount(): number {
  const db = getDb();
  db.prepare("DELETE FROM lobbies WHERE expires_at < datetime('now')").run();
  const row = db
    .prepare(
      "SELECT COUNT(*) as count FROM lobbies WHERE expires_at >= datetime('now')"
    )
    .get() as { count: number };
  return row.count;
}
