# =============================================================================
# Stage 1: deps — install PRODUCTION dependencies only
# =============================================================================
FROM node:22-alpine AS deps
RUN apk add --no-cache \
    libc6-compat \
    python3 \
    make \
    g++
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# =============================================================================
# Stage 2: runner — minimal production image
# =============================================================================
FROM node:22-alpine AS runner

RUN apk add --no-cache libc6-compat tini

WORKDIR /app
ENV NODE_ENV=production

USER node

COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package.json     ./
COPY --chown=node:node config/          ./config/
COPY --chown=node:node graphql/         ./graphql/
COPY --chown=node:node helpers/         ./helpers/
COPY --chown=node:node models/          ./models/
COPY --chown=node:node routes/          ./routes/
COPY --chown=node:node utils/           ./utils/
COPY --chown=node:node migrations/      ./migrations/
COPY --chown=node:node index.js         ./

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
    CMD wget -qO- http://localhost:4000/health || exit 1

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "index.js"]