from pathlib import Path

from flask import Flask, send_from_directory

from config import Config
from database.db import init_app
from routes.cards_routes import bp as cards_bp


def create_app(overrides=None):
    app = Flask(
        __name__,
        static_folder=Config.FRONTEND_DIR,
        static_url_path="",
    )
    app.config.from_object(Config)
    if overrides:
        app.config.update(overrides)
    init_app(app)
    app.register_blueprint(cards_bp)

    @app.get("/")
    def index():
        return send_from_directory(
            Path(app.config["FRONTEND_DIR"]) / "pages", "index.html")

    return app


if __name__ == "__main__":
    create_app().run(debug=True, port=5000)
