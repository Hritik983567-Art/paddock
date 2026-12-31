# 🏎️ Paddock Telemetry — API Specification & Route Reference

| Metadata | Details |
| :--- | :--- |
| **Document ID** | `PADDOCK-API-006` |
| **Version** | `1.1.0` (Updated December 2026) |
| **Protocol** | HTTPS / JSON / Next.js 16 Route Handlers |
| **Status** | Active |

---

## 1. Overview & Protocol Standards

All Paddock Telemetry API routes are hosted under the `/api` namespace as Next.js 16 Serverless Route Handlers. 
- **Content-Type**: `application/json; charset=utf-8`
- **Authentication**: Stateful cryptographic sessions via `HttpOnly`, `SameSite=Lax`, `Secure` cookies (`paddock_auth_token`).
- **Rate Limiting**: In-memory sliding window limiter (`app/lib/rateLimit.ts`).

```mermaid
flowchart LR
    CLIENT["Client Browser / Pit-Wall HUD"]
    
    subgraph Edge["Next.js 16 API Boundary (/api)"]
        RATELIMIT["rateLimit.ts<br/>(Sliding Window Store)"]
        ROUTER{"Route Resolver"}
        AUTH_ROUTES["/api/auth/*<br/>(Login, Register, Logout)"]
        DATA_ROUTES["/api/circuits, /api/news,<br/>/api/weather, /api/predictions/*"]
        LIVE_ROUTES["/api/live/telemetry<br/>(OpenF1 Live Telemetry)"]
    end

    subgraph Upstream["Upstream Services and Data Stores"]
        SUPABASE["Supabase Auth and Database"]
        JOLPICA["Jolpica / Ergast API (5-Min Cache)"]
        F1_LIVETIMING["Official F1 Live SignalR"]
    end

    CLIENT --> RATELIMIT
    RATELIMIT --> ROUTER
    RATELIMIT -.-> 429["HTTP 429 Too Many Requests"]

    ROUTER --> AUTH_ROUTES
    AUTH_ROUTES --> SUPABASE
    ROUTER --> DATA_ROUTES
    DATA_ROUTES --> JOLPICA
    ROUTER --> LIVE_ROUTES
    LIVE_ROUTES --> F1_LIVETIMING

    classDef edge fill:#0e1e2d,stroke:#00f2fe,stroke-width:2px,color:#fff;
    classDef route fill:#18181b,stroke:#3b82f6,stroke-width:1px,color:#e4e4e7;
    classDef ext fill:#1e1e38,stroke:#a855f7,stroke-width:1px,color:#f3e8ff;
    class RATELIMIT,ROUTER edge;
    class AUTH_ROUTES,DATA_ROUTES,LIVE_ROUTES route;
    class SUPABASE,JOLPICA,F1_LIVETIMING ext;
```


---

## 2. Authentication & Session Endpoints

### 2.1 Register New Account
- **Endpoint**: `POST /api/auth/register`
- **Access**: Public (Rate-limited: 10 req/min/IP)
- **Responses**:
  - `200 OK`: Account created via Supabase Auth.
  - `400 Bad Request`: Malformed JSON, missing fields, or password fails complexity rules.
  - `429 Too Many Requests`: IP rate limit exceeded.
  - `502 Bad Gateway` / `503 Service Unavailable`: Upstream Supabase registration failure (no fake-success local JWT fallback).

---

### 2.2 User Login (Server-Side Verified)
- **Endpoint**: `POST /api/auth/login`
- **Access**: Public (Rate-limited: 10 req/min/IP)
- **Request Body**:
```json
{
  "email": "engineer@ferrari.it",
  "password": "SecurePassword123!"
}
```
- **Response Headers**:
  - `Set-Cookie`: `paddock_auth_token=<HS256_JWT>; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`
- **Responses**:
  - `200 OK`:
    ```json
    {
      "success": true,
      "user": {
        "id": "e9c1d09b-6b2e-4b68-8097-123456789abc",
        "email": "engineer@ferrari.it",
        "emailConfirmed": true
      }
    }
    ```
  - `400 Bad Request`: Malformed JSON body or missing credentials.
  - `401 Unauthorized`: Invalid credentials or unconfirmed email.
  - `429 Too Many Requests`: Brute-force lockout triggered.

---

### 2.3 Verify Active Session
- **Endpoint**: `GET /api/auth/verify`
- **Access**: Authenticated via Cookie
- **Responses**:
  - `200 OK` (Valid Session):
    ```json
    {
      "authenticated": true,
      "user": {
        "id": "e9c1d09b-6b2e-4b68-8097-123456789abc",
        "email": "engineer@ferrari.it",
        "role": "Registered Telemetry Analyst"
      }
    }
    ```
  - `200 OK` (No Active Session):
    ```json
    { "authenticated": false, "user": null }
    ```

---

### 2.4 Logout Session Revocation
- **Endpoint**: `POST /api/auth/logout`
- **Access**: Authenticated
- **Response Headers**:
  - `Set-Cookie`: `paddock_auth_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; Secure`
- **Responses**:
  - `200 OK`:
    ```json
    { "success": true, "message": "Session invalidated successfully." }
    ```

---

### 2.5 Google Identity Verification
- **Endpoint**: `POST /api/auth/google`
- **Access**: Public
- **Request Body**:
```json
{
  "idToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjEy..."
}
```
- **Behavior**: Validates signature and audience claims against Google's public JWK set in `app/lib/googleOAuth.ts`, provisions the user if new, and issues the `paddock_auth_token` session cookie.

---

## 3. Circuit Geometry & Track Endpoints

### 3.1 Fetch Circuit Coordinates & Corners
- **Endpoint**: `GET /api/circuits`
- **Access**: Public / Cached
- **Query Parameters**:
  - `category` *(optional)*: `modern` | `historic` | `all` (default: `all`)
- **Responses**:
  - `200 OK`:
    ```json
    {
      "totalCircuits": 78,
      "circuits": [
        {
          "id": "monza",
          "name": "Autodromo Nazionale Monza",
          "country": "Italy",
          "lengthKm": 5.793,
          "cornersCount": 11,
          "coordinates": [[45.6189, 9.2812], [45.6192, 9.2815]],
          "corners": [
            {
              "number": 1,
              "name": "Variante del Rettifilo",
              "entrySpeed": 350,
              "apexSpeed": 75,
              "exitSpeed": 140,
              "gear": 2,
              "lateralG": 2.2
            }
          ]
        }
      ]
    }
    ```

### 3.2 Fetch Circuit Telemetry by Year & Circuit
- **Endpoint**: `GET /api/circuits/[year]/[circuit]`
- **Parameters**: `year` (e.g. `2026`, `2027`), `circuit` (e.g. `bahrain`, `silverstone`)
- **Responses**:
  - `200 OK`: Circuit layout, FastF1 GPS coordinates, corner markers, and metadata.

### 3.3 Race Winner Prediction Engine
- **Endpoint**: `GET /api/predictions/race/[raceId]`
- **Parameters**: `raceId` in route path (`YYYY_roundNumber`, e.g. `2024_19`, `2026_01`)
- **Query Parameters**:
  - `refresh=true` *(optional)*: Force model re-evaluation and recalculation, bypassing memory and disk caches.
- **Access**: Public / Rate-limited (60 req / 15 min / IP). Supports optional `paddock_auth_token` cookie or `Authorization: Bearer <token>` header.
- **Headers Returned**:
  - `X-Prediction-Stage`: `after_qualifying`
  - `X-Prediction-Status`: `calculated` | `unavailable`
  - `Cache-Control`: `public, s-maxage=300, stale-while-revalidate=86400` (on success) or `no-store` (when unavailable)
- **Responses**:
  - `200 OK` (Calculated Prediction):
    ```json
    {
      "raceId": "2024_19",
      "year": 2024,
      "round": 19,
      "circuitId": "americas",
      "status": "calculated",
      "stage": "after_qualifying",
      "predictedWinner": {
        "driverId": "norris",
        "code": "NOR",
        "driverName": "Lando Norris",
        "teamName": "McLaren",
        "winProbability": 0.4682
      },
      "driverProbabilities": [
        {
          "driverId": "norris",
          "code": "NOR",
          "driverName": "Lando Norris",
          "teamName": "McLaren",
          "gridPosition": 1,
          "winProbability": 0.4682,
          "podiumProbability": 0.8841,
          "top6Probability": 0.9652,
          "pointsProbability": 0.9912,
          "features": {
            "qualifyingPosition": 1,
            "qualifyingDeltaMs": 0,
            "rollingForm": 8.75,
            "constructorAeroIndex": 0.98
          }
        }
      ],
      "explanations": {
        "topFactors": [
          { "factor": "Pole Position Advantage", "weight": 0.38, "description": "Clean-air launch and inside line into Turn 1" }
        ],
        "driverSummaries": {}
      },
      "metadata": {
        "model": "paddock-predictor-catboost-v1.0.0",
        "generatedAt": "2026-10-21T10:14:00.000Z",
        "inputDataHash": "a9f82d1c764e5...",
        "officialResultsVerified": true
      }
    }
    ```
  - `200 OK` (Pre-Qualifying Lockout):
    ```json
    {
      "status": "unavailable",
      "error": "QUALIFYING_NOT_COMPLETED",
      "message": "Saturday Qualifying has not yet completed. Predictions unlock immediately following official grid verification."
    }
    ```
  - `400 Bad Request`: Missing or malformed `raceId` (e.g., `invalid_id`).
  - `429 Too Many Requests`: IP rate limit exceeded (`Retry-After: 60`).
  - `503 Service Unavailable`: Model artifact offline or corrupted.

---

## 4. Additional Active API Endpoints

The complete set of **13** active route handlers under `app/api/` also includes:

| Endpoint | Method(s) | Purpose & Integrity Behavior |
| :--- | :--- | :--- |
| `/api/live/telemetry` | `GET` | Fetches live session telemetry, stint tyres, pit stops, and race-control flag status from OpenF1; returns `null`/unavailable fields rather than fabricated defaults. |
| `/api/weather` | `GET` | Requires valid numeric `lat` and `lon` query parameters; returns `400 Bad Request` when missing/invalid (no default city fallback) and honest provider errors on outage. |
| `/api/news` | `GET` | Aggregates RSS/Atom F1 news feeds with feed-first XML media parsing, `twitter:image`/`og:image` fallback, bounded `ogImageCache` (200 entries), and 4-worker batch concurrency (`6000ms` timeout). |
| `/api/profile` | `GET`, `PATCH` | Authenticated user profile retrieval & update backed by Supabase (requires a verified Supabase user session). |
| `/api/account` | `DELETE` | Authenticated account deletion using verified user ID / safe paginated lookup. |

*(Legacy reference note: `/api/f1/[...path]` has been superseded by the dedicated handlers listed above.)*

---

## 5. HTTP Status Code Conventions

| Status Code | Reason | Description |
| :--- | :--- | :--- |
| `200 OK` | Success | Request succeeded and response payload delivered. |
| `400 Bad Request` | Validation Error | Missing parameters, malformed JSON, or invalid syntax. |
| `401 Unauthorized` | Auth Required | Missing, expired, or invalid session token. |
| `403 Forbidden` | Access Denied | Email address not yet verified or account suspended. |
| `405 Method Not Allowed` | Method Mismatch | e.g. GET request sent to a POST-only endpoint. |
| `429 Too Many Requests` | Rate Limited | Sliding window request limit exceeded for client IP. |
| `502 Bad Gateway` | Upstream Outage | Upstream telemetry service (Jolpica / FastF1) unreachable. |
