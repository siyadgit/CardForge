-- PostgreSQL schema for CardForge. Safe to run more than once.

CREATE TABLE IF NOT EXISTS users (
    id            SERIAL PRIMARY KEY,
    username      TEXT UNIQUE NOT NULL,
    email         TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cards (
    id         SERIAL PRIMARY KEY,
    user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
    card_type  TEXT NOT NULL CHECK (card_type IN ('trading', 'tarot', 'playing')),
    card_name  TEXT NOT NULL,
    card_data  JSONB NOT NULL,
    image_path TEXT,
    is_public  BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS templates (
    id            SERIAL PRIMARY KEY,
    template_name TEXT NOT NULL,
    card_type     TEXT NOT NULL CHECK (card_type IN ('trading', 'tarot', 'playing')),
    template_data JSONB NOT NULL,
    preview_image TEXT
);

CREATE INDEX IF NOT EXISTS idx_cards_type_created
    ON cards (card_type, created_at DESC);
