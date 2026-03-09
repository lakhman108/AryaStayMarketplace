# =============================================================================
# Stage 1: deps — install PRODUCTION dependencies only
# =============================================================================
FROM node:22-alpine AS deps

# Build tools required by native addons:
#   bcrypt  → needs python3 + make + g++
#   sharp   → needs vips (included in sharp's prebuilt binary for linux-musl)
#   heic-convert → needs libde265 headers
RUN apk add --no-cache \
      libc6-compat \
      python3 \
      make \
      g++

WORKDIR /app

# Copy manifests first for optimal layer caching
COPY package.json package-lock.json ./

# Install only production dependencies
# --omit=dev excludes devDependencies (sequelize-cli not needed at runtime)
RUN npm ci --omit=dev

# =============================================================================
# Stage 2: runner — minimal production image
# =============================================================================
FROM node:22-alpine AS runner

# Runtime libraries needed by native modules compiled in the deps stage
RUN apk add --no-cache libc6-compat

WORKDIR /app

ENV NODE_ENV=production

# Use the built-in non-root "node" user that ships with the official image
# (uid=1000, gid=1000) — avoids running the server as root
USER node

# Copy production node_modules from the deps stage
COPY --from=deps --chown=node:node /app/node_modules ./node_modules

# Copy application source code
# Sequential pattern: copy files least-likely to change first (for layer caching)
COPY --chown=node:node package.json ./
COPY --chown=node:node config/    ./config/
COPY --chown=node:node graphql/   ./graphql/
COPY --chown=node:node helpers/   ./helpers/
COPY --chown=node:node models/    ./models/
COPY --chown=node:node routes/    ./routes/
COPY --chown=node:node utils/     ./utils/
COPY --chown=node:node migrations/ ./migrations/
COPY --chown=node:node index.js   ./

# Backend GraphQL server listens on port 4000 by default (config/index.js)
EXPOSE 4000

# Health check — Docker will poll /health every 30s.
# Unhealthy containers are automatically restarted by Docker Compose.
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD wget -qO- http://localhost:4000/health || exit 1

# node index.js starts the Express server directly (no process manager needed;
# Docker + init: true handle signal forwarding and zombie reaping)
CMD ["node", "index.js"]
