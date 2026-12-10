# Architecture

## High-level overview

```
┌──────────────┐        HTTPS/REST         ┌───────────────────┐
│   React SPA  │ ───────────────────────▶ │   Express API      │
│  (client/)   │ ◀─────────────────────── │   (server/)        │
└──────┬───────┘        WebSocket          └─────────┬──────────┘
       │              (Socket.IO)                     │
       │                                                │ Mongoose
       ▼                                                ▼
  Browser storage                                 ┌───────────┐
  (Zustand + persist                               │  MongoDB  │
   for session only)                                └───────────┘
                                                          │
                                           ┌──────────────┴───────────────┐
                                           │  BlockchainTransaction        │
                                           │  collection (hash-chain)      │
                                           │  optionally anchored to a     │
                                           │  deployed Solidity contract   │
                                           │  via server/services/         │
                                           │  blockchain/onChainAdapter.js │
                                           └────────────────────────────────┘
```

## Backend layering

Every request flows through the same pipeline, defined in `server/app.js`:

```
Helmet → CORS → express.json → cookie-parser → sanitizeMiddleware → rate limiter
   → route → authMiddleware (if protected) → roleMiddleware / permissionMiddleware
   → validationMiddleware (Zod) → controller → service → model → response
   → errorMiddleware (centralized)
```

- **`routes/`** only wire URL + HTTP verb + middleware chain to a controller. No business logic.
- **`controllers/`** parse `req`, call one or more services, shape the `ApiResponse`. No direct Mongoose queries beyond simple reads.
- **`services/`** hold all business logic: the donation approval workflow, blood reservation (FEFO), the hospital matching algorithm, the blockchain hash-chain, notification dispatch. Services are the only place `models/` are written to for anything beyond trivial reads, so a given piece of business logic exists in exactly one place.
- **`models/`** are Mongoose schemas only — validation, indexes, small instance methods (e.g. `DonorProfile.nextEligibleDate()`). No business logic that spans multiple documents.
- **`sockets/`** define the real-time event names and the connection/auth handshake; emission happens at the service call site that already has the changed document, via `notificationService.getIO()`.
- **`jobs/`** are `node-cron` schedules that call the same services the HTTP layer uses — there is no separate "batch" logic path.

## Frontend layering

- **`services/`** — one file per domain, thin wrappers around a shared Axios instance (`services/api.js`) that attaches the JWT and silently refreshes it once on a 401.
- **`store/`** — Zustand stores. Only `authStore` is persisted (session only — the refresh token itself lives in an httpOnly cookie, never in JS-readable storage).
- **`hooks/`** — `useAuth`, `useSocket`, `usePermissions`, `useDebounce`, `usePagination`.
- **`layouts/`** — one per role (`DonorLayout`/`ReceiverLayout` are merged into `UserLayout` since a single account can be both), each wrapping the shared `DashboardLayout` (navbar + sidebar + mobile nav) with role-specific navigation items.
- **`components/`** — grouped by domain (`hospitals/`, `beds/`, `blood/`, `requests/`, `blockchain/`, `notifications/`, `dashboard/`) plus a `common/` folder of primitives (Button, Input, Modal, DataTable, etc.) every page composes from.
- **`pages/`** — route targets only; data fetching + local state, composed from `components/`.
- **`routes/AppRoutes.jsx`** — the single source of truth for the route tree, guarded by `ProtectedRoute` (any authenticated user) and `RoleRoute` (role allow-list).

## Real-time architecture

Socket.IO rooms:

- `user:<userId>` — personal notifications (`notification:new`)
- `role:<ROLE>` — role-wide broadcasts (e.g. low-stock alerts to all Blood Staff)
- `hospital:<hospitalId>` — live bed/blood events for anyone viewing that hospital (public availability boards, staff dashboards)

The socket handshake authenticates with the same JWT used for REST calls but degrades gracefully to an anonymous connection if no token is present, so public pages (like the Emergency Search results) can still subscribe to a hospital's live availability without logging in.

## Why donation eligibility is never automated

The donation model deliberately separates **preliminary self-screening** (`screeningAnswers`, filled in by the donor) from **eligibilityStatus**, which can only be set by a Blood Staff/Admin user via `donationService.reviewDonation()`. No code path infers medical eligibility from the screening answers — this is intentional: MediSync Care coordinates and records the workflow, it does not practice medicine.
