FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

# Install dependencies first so Docker can cache this layer
COPY backend/requirements.txt backend/requirements.txt
RUN pip install --no-cache-dir -r backend/requirements.txt gunicorn

# Copy the app
COPY backend/ backend/
COPY frontend/ frontend/

# Run as a non-root user and give it the folders it writes to
RUN useradd --create-home appuser \
    && mkdir -p backend/database backend/uploads \
    && chown -R appuser:appuser /app
USER appuser

# Uploaded images survive container restarts (card data lives in PostgreSQL)
VOLUME ["/app/backend/uploads"]

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:5000/api/health')" || exit 1

WORKDIR /app/backend
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--workers", "2", "app:create_app()"]
