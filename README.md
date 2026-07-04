# GreenGuard 🌱

Smart agriculture IoT platform for greenhouse monitoring and automation.

Track environmental conditions, control actuators, and automate growth rules — all from a real-time dashboard.

## Features

- **Live Sensor Monitoring** — temperature, humidity, soil moisture, light intensity, CO₂, pH
- **Multi-Zone Tracking** — organize sensors by greenhouse zones (seedling, grow, flowering, etc.)
- **Growth Automation** — rule-based engine: trigger irrigation when soil is dry, vent when hot, alert on anomalies
- **Real-Time Dashboard** — live updates via Socket.IO with Recharts visualizations
- **Device Management** — register sensors and actuators with auto-generated tokens
- **Secure Auth** — JWT-based registration and login

## Tech Stack

| Layer | Stack |
|-------|-------|
| Frontend | React 18, Vite, Recharts, React Router, Socket.IO Client |
| Backend | Node.js, Express, Mongoose, Socket.IO |
| Database | MongoDB |
| Auth | bcryptjs + JSON Web Tokens |
| IoT Protocol | MQTT-ready (MQTT broker configurable) |

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB running on `localhost:27017` (or remote URI)

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:3002` with the API proxied to `http://localhost:5002`.

## API Overview

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Register new user |
| POST | `/api/auth/login` | — | Login |
| GET | `/api/auth/me` | JWT | Current user |
| GET/POST | `/api/devices` | JWT | List / Create devices |
| PUT/DELETE | `/api/devices/:id` | JWT | Update / Remove device |
| POST | `/api/devices/:id/command` | JWT | Send command to device |
| GET | `/api/telemetry?deviceId=&sensor=&limit=` | JWT | Query telemetry |
| POST | `/api/telemetry` | Device Token | Ingest sensor reading |
| GET | `/api/telemetry/latest` | JWT | Latest readings per sensor |
| GET/POST | `/api/automation` | JWT | List / Create automation rules |
| PUT/DELETE | `/api/automation/:id` | JWT | Update / Remove rule |
| POST | `/api/automation/:id/toggle` | JWT | Toggle rule active state |

## Simulating Sensor Data

Send a telemetry reading from any HTTP client:

```bash
curl -X POST http://localhost:5002/api/telemetry \
  -H "Content-Type: application/json" \
  -d '{
    "token": "<device-token>",
    "sensor": "soil_moisture",
    "value": 28.5,
    "unit": "%"
  }'
```

## Project Structure

```
greenguard/
├── backend/
│   ├── src/
│   │   ├── server.js          # Express + Socket.IO entry
│   │   ├── middleware/auth.js  # JWT middleware
│   │   ├── models/            # Mongoose schemas
│   │   ├── routes/            # API route handlers
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/               # Axios client
│   │   ├── context/           # Auth context
│   │   ├── pages/             # Dashboard, Devices, etc.
│   │   ├── App.jsx
│   ├── .env.example
│   └── package.json
└── README.md
```

## License

MIT
