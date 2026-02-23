# Medium Backend (minimal)

Quick Express + MongoDB backend for the client. Features:
- Auth endpoints: `/api/auth/register`, `/api/auth/login` (returns JWT)

Setup

1. Copy `.env.example` to `.env` and fill `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies and run dev server:

```bash
cd server
npm install
npm run dev
```

Notes
- Server runs on `PORT` (default 5000).
- CORS is enabled for the client; update in `index.js` if you need a stricter policy.

Example curl

Register:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","password":"secret"}'
```

Login:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"secret"}'
```
