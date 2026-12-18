from flask import Blueprint, current_app, jsonify, request
from psycopg2.extras import Json

from database.db import query
from services.card_service import card_name, clean_card

bp = Blueprint("cards", __name__, url_prefix="/api")


def _row(row):
    return {
        "id": row["id"],
        "type": row["card_type"],
        "name": row["card_name"],
        "data": row["card_data"],
        "created_at": row["created_at"].isoformat(),
    }


@bp.get("/health")
def health():
    query("SELECT 1")
    return jsonify(status="ok")


@bp.get("/cards")
def list_cards():
    limit = min(max(request.args.get("limit", 24, type=int), 1), 100)
    card_type = request.args.get("type")
    sql = "SELECT * FROM cards WHERE is_public"
    args = []
    if card_type:
        sql += " AND card_type = %s"
        args.append(card_type)
    sql += " ORDER BY created_at DESC, id DESC LIMIT %s"
    args.append(limit)
    return jsonify([_row(r) for r in query(sql, args)])


@bp.post("/cards")
def create_card():
    body = request.get_json(silent=True) or {}
    card_type = body.get("type")
    try:
        data = clean_card(card_type, body.get("data"))
    except ValueError as err:
        return jsonify(error=str(err)), 400
    row = query(
        "INSERT INTO cards (card_type, card_name, card_data) "
        "VALUES (%s, %s, %s) RETURNING *",
        (card_type, card_name(card_type, data), Json(data)),
        one=True, commit=True)
    return jsonify(_row(row)), 201


@bp.delete("/cards/<int:card_id>")
def delete_card(card_id):
    token = current_app.config["ADMIN_TOKEN"]
    if not token or request.headers.get("X-Admin-Token") != token:
        return jsonify(error="Admin token required."), 403
    query("DELETE FROM cards WHERE id = %s", (card_id,), commit=True)
    return "", 204
