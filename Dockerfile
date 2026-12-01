# Pin the Bun version: payload's CLI uses tsx, which breaks on Bun 1.4.5.
FROM oven/bun:1.4.4-alpine AS base
WORKDIR /app

FROM base AS deps
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# buildConfig reads these at import time; no real DB connection is made here.
# --disable-transpile skips Payload's tsx loader, which is incompatible with Bun
# (there is no `node` binary in this image to fall back to).
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build \
    PAYLOAD_SECRET=build-placeholder \
    bun run build -- --disable-transpile

FROM base AS runner
ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 payload
RUN mkdir -p /app/media && chown payload:nodejs /app/media

COPY --from=builder --chown=payload:nodejs /app/package.json ./package.json
COPY --from=builder --chown=payload:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=payload:nodejs /app/dist ./dist
COPY --from=builder --chown=payload:nodejs /app/server ./server
# server/index.ts imports src/mastra at runtime (Elysia mounts /api/mastra).
COPY --from=builder --chown=payload:nodejs /app/src/mastra ./src/mastra

USER payload

EXPOSE 3000

ENV PORT=3000

CMD ["bun", "server/index.ts"]
