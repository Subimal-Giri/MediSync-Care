# Deployment Guide

## Overview

Three independently deployable pieces:

1. **`server/`** — Node.js API + Socket.IO. Deploy anywhere that runs Node 18+ (Render, Railway, Fly.io, a VPS with PM2, ECS/EKS, etc.).
2. **`client/`** — static Vite build. Deploy to any static host (Vercel, Netlify, Cloudflare Pages, S3+CloudFront, or served by the same Node process via `express.static`).
3. **`blockchain/`** — only needed if you turn on `BLOCKCHAIN_MODE=onchain`. Deploy `ResourceAudit.sol` to any EVM chain (a testnet like Sepolia is a reasonable default; see `docs/blockchain/BLOCKCHAIN_DESIGN.md`).

## Server

```bash
cd server
npm install --omit=dev
npm run seed        # first deploy only — creates admin/staff accounts + sample data
npm start            # or: pm2 start server.js --name mediSync-care-api
```

Required environment variables (see `server/.env.example`): `MONGODB_URI`, `CLIENT_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `COOKIE_SECRET`. Use long, random values for every secret in production — never reuse the `.env.example` placeholders.

Put the API behind a reverse proxy (nginx, Caddy, or your platform's built-in load balancer) that terminates TLS and forwards WebSocket upgrade requests (`/socket.io`) — Socket.IO needs the `Upgrade`/`Connection` headers passed through.

## Client

```bash
cd client
npm install
npm run build        # outputs to client/dist/
```

Set `VITE_API_BASE_URL` and `VITE_SOCKET_URL` to your deployed server's public URL before building — Vite inlines `VITE_*` env vars at build time, not runtime.

If serving the client from the same Node process as the API (single-origin, simplest CORS story), add to `server/app.js`:

```js
app.use(express.static(path.join(__dirname, '../client/dist')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../client/dist/index.html')));
```//  placed after the `/api` routes so it only catches non-API paths.

## MongoDB

Any MongoDB 6+ instance works — MongoDB Atlas is the easiest managed option. Make sure the connecting IP/network is allow-listed and the user has `readWrite` on the target database. The app creates all indexes automatically on first connection via Mongoose schema definitions.

## Checklist before going live

- [ ] Rotate every secret in `.env` away from the example values
- [ ] Set `NODE_ENV=production` (disables stack traces in error responses)
- [ ] Configure real SMTP credentials (`EMAIL_*`) — without them, password-reset/verification emails only log to the server console
- [ ] Point `CLIENT_URL` at your real frontend origin (CORS + cookie `sameSite` depend on it)
- [ ] Run the seed script once, then immediately change the default admin/staff passwords
- [ ] Decide on `BLOCKCHAIN_MODE` — `simulated` (default, zero extra infra) is fully functional on its own
- [ ] Set up MongoDB backups (the audit trail and donation records are exactly the kind of data you don't want to lose)
