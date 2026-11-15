# ==============================================================================
# PADDOCK LIVE INGESTION WORKER DOCKERFILE
# Deployable to Railway, Render, Fly.io, or any container host
# ==============================================================================

FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json ./
RUN npm install

COPY . ./
RUN npx tsc

FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package.json ./
RUN npm install --omit=dev

COPY --from=builder /app/dist ./dist

CMD ["node", "dist/index.js"]
