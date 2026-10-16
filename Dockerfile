# syntax=docker/dockerfile:1
#
# Production image for the Scandic Digital site (Next.js standalone + Prisma/SQLite).
# Build:  docker build --build-arg NEXT_PUBLIC_SITE_URL=https://scandicdigital.fi -t scandic-site .
# The SQLite database lives on a volume at /app/data; see docker-compose.yml.

ARG NODE_VERSION=22

# ---------- base: Debian slim + OpenSSL (required by Prisma engines) ----------
FROM node:${NODE_VERSION}-bookworm-slim AS base
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# ---------- deps: install exactly what the lockfile says ----------
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# ---------- builder: generate Prisma client and build Next.js ----------
# Also used by the compose "tools" service to run prisma/seed.ts and scripts/*.ts.
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# NEXT_PUBLIC_* values are inlined into the bundle at build time.
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_GA_MEASUREMENT_ID
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL} \
    NEXT_PUBLIC_GA_MEASUREMENT_ID=${NEXT_PUBLIC_GA_MEASUREMENT_ID} \
    # Build-time placeholder only; the real database is configured at runtime.
    DATABASE_URL=file:/tmp/build.db

RUN npx prisma generate && npm run build

# ---------- runner: minimal runtime ----------
FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    DATABASE_URL=file:/app/data/app.db

# Prisma CLI (same version as the lockfile) to apply the schema on startup.
COPY --from=builder /app/node_modules/prisma/package.json /tmp/prisma-package.json
RUN npm install -g --no-audit --no-fund "prisma@$(node -p "require('/tmp/prisma-package.json').version")" \
  && npm cache clean --force \
  && rm /tmp/prisma-package.json

COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/prisma/schema.prisma ./prisma/schema.prisma
COPY --chown=node:node docker/entrypoint.sh /usr/local/bin/entrypoint.sh

RUN chmod +x /usr/local/bin/entrypoint.sh && mkdir -p /app/data && chown node:node /app/data

USER node
VOLUME ["/app/data"]
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/robots.txt').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
