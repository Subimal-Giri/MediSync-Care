# Security Design

## Authentication

- **Passwords**: bcrypt, 12 rounds, never returned in any API response (`sanitizeUser()` strips it; the schema field is also `select: false` by default).
- **Access tokens**: short-lived JWT (default 15 min), signed with `JWT_ACCESS_SECRET`, sent in `Authorization: Bearer`.
- **Refresh tokens**: longer-lived JWT (default 7 days), stored **only** as an httpOnly, `sameSite` cookie scoped to `/api/v1/auth` — never exposed to JavaScript, so an XSS payload cannot exfiltrate it. The server additionally stores a SHA-256 hash of every issued refresh token in `RefreshToken`, so a token can be revoked (logout, rotation, or a detected reuse) independent of its JWT expiry.
- **Rotation**: every `/auth/refresh` call revokes the presented token and issues a new pair (rotation-on-use), limiting the blast radius of a leaked refresh token to a single use.

## Authorization (RBAC)

Two complementary layers, both in `server/middleware/`:

- **`roleMiddleware(...roles)`** — coarse allow-list by `user.role` (e.g. `ADMIN` only).
- **`permissionMiddleware(key)`** — looks up `PERMISSIONS[key]` in `constants/permissions.js`, a single flat map from capability → allowed roles (`MANAGE_BEDS`, `VERIFY_DONATIONS`, `APPROVE_BLOOD_REQUESTS`, …). Routes reference the capability, not the role list, so a permission's allowed roles can change in one place without touching every route.

Ownership checks (a receiver can only cancel *their own* pending request) are done in the controller after the permission/role check, comparing `req.user._id` to the document's owner field.

## Input validation & sanitization

- **Zod schemas** (`server/validators/`) validate and coerce every request body before it reaches a controller; `validationMiddleware` replaces `req.body` with the parsed, type-safe result.
- **`sanitizeMiddleware`** strips any key starting with `$` or containing `.` from `body`/`query`/`params` on every request, closing MongoDB operator-injection (`{"$gt": ""}`-style NoSQL injection) without adding a dependency.
- **Rate limiting** via `express-rate-limit`: a tighter window on `/auth/*` specifically to slow credential-stuffing/brute-force attempts.

## Transport & headers

- **Helmet** sets standard security headers (CSP baseline, `X-Content-Type-Options`, etc.) on every response.
- **CORS** is locked to a single configured origin (`CLIENT_URL`) with credentials enabled — required for the httpOnly cookie flow to work cross-origin in development.

## Error handling

`errorMiddleware` normalizes every error type (Mongoose `ValidationError`, duplicate-key `11000`, `CastError`, JWT errors, and any `ApiError`) into the same response shape and **never leaks a stack trace outside `NODE_ENV=development`.**

## Data minimization on the audit trail

The blockchain hash-chain (`BlockchainTransaction.summary` → `dataHash`) is built exclusively from non-identifying fields: IDs, statuses, blood groups, counts, timestamps. No name, phone number, email, or free-text field is ever hashed into a chain entry — see `docs/blockchain/BLOCKCHAIN_DESIGN.md`. This matters because a hash-chain (and doubly so an on-chain anchor) is effectively append-only and hard to fully erase, so it must never become a shadow copy of personal data subject to a deletion request.

## Things to harden before a real launch

- Add centralized secret management (this repo uses `.env` files, fine for development, not for production).
- Add structured logging + an APM/error tracker (the built-in `logger.js` is intentionally minimal).
- Add CSRF protection if you ever add a cookie-authenticated (non-Bearer) write endpoint.
- Add account lockout / CAPTCHA on repeated failed logins beyond what rate limiting alone provides.
- Run a dependency audit (`npm audit`) and pin exact versions before production deployment.
