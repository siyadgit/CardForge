from pathlib import Path

import psycopg2
from flask import current_app, g
from psycopg2.extras import RealDictCursor

SCHEMA = Path(__file__).resolve().parent / "schema.sql"


def get_db():
    if "db" not in g:
        g.db = psycopg2.connect(
            current_app.config["DATABASE_URL"], cursor_factory=RealDictCursor)
    return g.db


def close_db(_error=None):
    conn = g.pop("db", None)
    if conn is not None:
        conn.close()


def query(sql, args=(), one=False, commit=False):
    """Run one statement. Returns rows (or one row) for statements that return data."""
    conn = get_db()
    with conn.cursor() as cur:
        cur.execute(sql, args)
        rows = cur.fetchall() if cur.description else []
    if commit:
        conn.commit()
    if one:
        return rows[0] if rows else None
    return rows


def init_db():
    conn = get_db()
    with conn.cursor() as cur:
        cur.execute(SCHEMA.read_text(encoding="utf-8"))
    conn.commit()


def init_app(app):
    app.teardown_appcontext(close_db)
    with app.app_context():
        init_db()
