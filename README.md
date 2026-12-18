# CardForge

<<<<<<< HEAD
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
=======
A card design studio that runs in the browser. Create trading cards, tarot cards and playing cards in one place, preview them live in 3D, and save them to your collection.

## Features
- Three studios: Trading, Tarot and Playing, each with its own card style
- Live preview with tilt, foil sheen and card flip
- Upload your own artwork
- Save and reload designs from your collection
- Flask and SQLite backend (planned)
- Docker and Jenkins CI/CD pipeline

## Tech stack
HTML5, CSS3, JavaScript, Python Flask, SQLite, Pillow, Docker, Jenkins


## Project structure
    frontend/   pages, css, js
    backend/    Flask app, routes, models, services
    database/   schema.sql

## Roadmap
- PNG and PDF export
- Public gallery
- Bulk deck generator
- User accounts
>>>>>>> cd51164ec6463b7057e7264fa7aded6c1e1739c7
