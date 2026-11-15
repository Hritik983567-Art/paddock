# Paddock Live Data Ingestion Worker

The **Paddock Live Data Worker** is an autonomous, persistent daemon service that continuously ingests Formula 1 live timing, micro-sectors, car telemetry, tyre stints, and pit wall notifications from **OpenF1** and normalizes the payload into **Supabase PostgreSQL**.

The Paddock Next.js frontend deployed on Vercel then subscribes via **Supabase Realtime**, achieving sub-2s streaming telemetry delivery without exhausting Vercel serverless function execution limits.

---

## Architecture Flow

```
OpenF1 Live API (REST / Stream)
          │
          ▼
Paddock Live Worker (Railway / Render / VPS daemon)
          │
          ▼ (Validated & Deduplicated Batch Upserts)
Supabase PostgreSQL (Database Tables)
          │
          ▼ (Realtime WebSocket Broadcast)
Paddock Next.js Frontend (/live on Vercel)
```

---

## Deployment Options

### Option 1: Railway / Render (Recommended One-Click Cloud Deployment)
1. Link your repository on [Railway](https://railway.app) or [Render](https://render.com).
2. Set the Root Directory to `/worker` (or build using `/worker/Dockerfile`).
3. Configure the following Environment Variables:
   - `SUPABASE_URL`: `https://your-project.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY`: `your-service-role-key`
4. Deploy the service. The service will auto-restart and maintain persistent connection with OpenF1 and Supabase.

### Option 2: Linux VPS / Docker
```bash
cd worker
docker build -t paddock-live-worker .
docker run -d --restart always \
  -e SUPABASE_URL="https://your-project.supabase.co" \
  -e SUPABASE_SERVICE_ROLE_KEY="your-service-role-key" \
  --name paddock-worker paddock-live-worker
```

### Option 3: Local Development
```bash
cd worker
npm install
npm run dev
```

---

## Features
- **Adapter Pattern**: Built on `ILiveDataProvider` so the data provider can be seamlessly swapped (e.g., OpenF1, FastF1, or official SignalR).
- **Incremental Polling**: Leverages `date>=...` timestamp anchors to avoid duplicate bandwidth consumption and respect provider rate limits.
- **Failover & Exponential Backoff**: Recovers gracefully when track sessions pause or network disconnects occur.
- **Strict Deduplication**: Pit stop and race control event keys prevent duplicated user notifications.
