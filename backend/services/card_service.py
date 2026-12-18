"""Validation and cleaning for card data. Mirrors the frontend rules."""

RANKS = ("A", "2", "3", "4", "5", "6", "7", "8", "9", "10",
         "J", "Q", "K", "Joker")

FIELDS = {
    "trading": {
        "name": "text", "desc": "text", "ability": "text",
        "rarity": ("Common", "Rare", "Legendary"),
        "element": ("Fire", "Water", "Earth", "Air"),
        "atk": "num", "def": "num", "hp": "num",
    },
    "tarot": {
        "title": "text", "num": "text", "up": "text", "rev": "text",
        "arcana": ("Major", "Minor"),
        "theme": ("Moon", "Sun", "Star"),
        "symbol": ("\u263e", "\u2609", "\u2726", "\u2645", "\u2646"),
    },
    "playing": {
        "rank": RANKS,
        "suit": ("\u2665", "\u2666", "\u2663", "\u2660"),
        "theme": ("Ivory", "Noir", "Gold"),
    },
}


def clean_card(card_type, data):
    if card_type not in FIELDS:
        raise ValueError("Unknown card type.")
    if not isinstance(data, dict):
        raise ValueError("Card data must be an object.")
    out = {}
    for key, kind in FIELDS[card_type].items():
        value = str(data.get(key, ""))[:200]
        if kind == "text":
            out[key] = value.strip()
        elif kind == "num":
            out[key] = str(min(99, max(0, int(value)))) if value.isdigit() else "0"
        else:
            out[key] = value if value in kind else kind[0]
    return out


def card_name(card_type, data):
    if card_type == "trading":
        return data["name"] or "Untitled"
    if card_type == "tarot":
        return data["title"] or "Untitled"
    return "Joker" if data["rank"] == "Joker" else data["rank"] + data["suit"]
