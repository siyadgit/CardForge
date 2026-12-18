import os

import pytest

from app import create_app
from database.db import query

TEST_URL = os.environ.get("TEST_DATABASE_URL")

pytestmark = pytest.mark.skipif(
    not TEST_URL, reason="Set TEST_DATABASE_URL to run database tests")


@pytest.fixture()
def client():
    app = create_app({"DATABASE_URL": TEST_URL,
                      "ADMIN_TOKEN": "secret", "TESTING": True})
    with app.app_context():
        query("TRUNCATE cards RESTART IDENTITY", commit=True)
    return app.test_client()


def test_health(client):
    assert client.get("/api/health").get_json() == {"status": "ok"}


def test_create_and_list(client):
    res = client.post("/api/cards", json={
        "type": "trading",
        "data": {"name": "Ember Warden", "rarity": "Nope", "atk": "7"}})
    assert res.status_code == 201
    card = res.get_json()
    assert card["data"]["rarity"] == "Common"  # invalid value is replaced
    assert card["data"]["atk"] == "7"
    cards = client.get("/api/cards").get_json()
    assert [c["name"] for c in cards] == ["Ember Warden"]


def test_rejects_unknown_type(client):
    res = client.post("/api/cards", json={"type": "bingo", "data": {}})
    assert res.status_code == 400


def test_delete_needs_admin_token(client):
    card = client.post("/api/cards", json={
        "type": "playing", "data": {"rank": "A", "suit": "\u2660"}}).get_json()
    assert client.delete(f"/api/cards/{card['id']}").status_code == 403
    ok = client.delete(f"/api/cards/{card['id']}",
                       headers={"X-Admin-Token": "secret"})
    assert ok.status_code == 204
    assert client.get("/api/cards").get_json() == []
