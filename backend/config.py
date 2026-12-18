import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent


class Config:
    DATABASE_URL = os.environ.get(
        "DATABASE_URL",
        "postgresql://cardforge:cardforge@localhost:5432/cardforge")
    ADMIN_TOKEN = os.environ.get("ADMIN_TOKEN", "")
    MAX_CONTENT_LENGTH = 64 * 1024
    FRONTEND_DIR = str(BASE_DIR.parent / "frontend")
