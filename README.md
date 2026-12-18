# CardForge

Design trading, tarot and playing cards in the browser. Live 3D preview, a saved collection, and a public gallery.
Stack: HTML, CSS, JavaScript, Python Flask, PostgreSQL, Docker, Jenkins.

## Run with Docker (easiest)
    cp .env.example .env        # then edit the passwords
    docker compose up --build
Open http://localhost:5000

## Run without Docker
1. Start PostgreSQL and create a database called `cardforge`.
2. Create a venv and install: `python -m venv .venv`, activate it, then `pip install -r backend/requirements.txt`
3. Set `DATABASE_URL` (see `.env.example`) and run `python backend/app.py`

## Tests
    TEST_DATABASE_URL=postgresql://user:pass@localhost:5432/test pytest backend

## API
- `GET /api/cards?type=&limit=`  list public cards
- `POST /api/cards`  publish a card
- `DELETE /api/cards/<id>`  needs header `X-Admin-Token`
- `GET /api/health`
