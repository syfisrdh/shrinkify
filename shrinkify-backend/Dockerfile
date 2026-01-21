# Python image with uv pre-installed
FROM ghcr.io/astral-sh/uv:python3.13-bookworm-slim

# Set working directory to /app
WORKDIR /app

# Enable bytecode compilation
ENV UV_COMPILE_BYTECODE=1

# Copy from the cache instead of linking since it's a mounted volume
ENV UV_LINK_MODE=copy

# Copy the lock file and pyproject.toml
# Install dependencies
# --no-dev: Install only production dependencies
# --no-root: specific to uv, avoids installing the project itself as a package if not needed yet
COPY uv.lock pyproject.toml /app/
RUN uv sync --frozen --no-install-project --no-dev

# Copy the rest of the application code
COPY . /app

# Place the executable environment in the path
ENV PATH="/app/.venv/bin:$PATH"

# Expose the port that the application listens on.
# Railway sets the PORT environment variable.
ENV PORT=8000
EXPOSE $PORT

# Run the application.
CMD uvicorn app.main:app --host 0.0.0.0 --port $PORT
