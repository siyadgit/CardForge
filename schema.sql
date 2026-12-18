PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    username      TEXT UNIQUE NOT NULL,
    email         TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at    TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cards (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
    card_type  TEXT NOT NULL CHECK (card_type IN ('trading', 'tarot', 'playing')),
    card_name  TEXT NOT NULL,
    card_data  TEXT NOT NULL,            -- JSON string
    image_path TEXT,
    is_public  INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS templates (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    template_name TEXT NOT NULL,
    card_type     TEXT NOT NULL CHECK (card_type IN ('trading', 'tarot', 'playing')),
    template_data TEXT NOT NULL,         -- JSON string
    preview_image TEXT
);

CREATE INDEX IF NOT EXISTS idx_cards_type_created
    ON cards (card_type, created_at DESC);
  
