# OAuth2 Mock Server

Lightweight OAuth2 mock server for testing client credentials flow.

## Setup

```bash
npm install
npm start
```

Server runs on http://localhost:3000

## Usage

### Get Access Token

**Endpoint:** `POST /oauth/token`

**Request:**
```bash
curl -X POST http://localhost:3000/oauth/token \
  -H "Content-Type: application/json" \
  -d '{
    "grant_type": "client_credentials",
    "client_id": "test-client-id",
    "client_secret": "test-client-secret"
  }'
```

**Response:**
```json
{
  "access_token": "a1b2c3d4e5f6...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "scope": "read write"
}
```

## Test Clients

| Client ID | Client Secret |
|-----------|---------------|
| `test-client-id` | `test-client-secret` |
| `app-client-123` | `super-secret-key` |
| `dev-client` | `dev-secret-2024` |

## Health Check

```bash
curl http://localhost:3000/health
```