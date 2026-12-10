# API Documentation

Base URL: `http://localhost:5000/api/v1` (configurable via `PORT` / reverse proxy in production)

All responses share this envelope:
```json
{ "success": true, "message": "…", "data": { } }
```
Paginated list endpoints nest `{ data: [...], pagination: { page, limit, total, totalPages, hasNextPage, hasPrevPage } }` inside `data`.

Authenticate with `Authorization: Bearer <accessToken>`. The refresh token is an httpOnly cookie set automatically by `/auth/login` and `/auth/register` — the frontend never touches it directly.

---

## Auth — `/auth`
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/register` | — | Create an account. Returns `{ user, accessToken }` + sets refresh cookie. |
| POST | `/login` | — | Returns `{ user, accessToken }` + sets refresh cookie. |
| POST | `/logout` | — | Revokes the refresh token, clears the cookie. |
| POST | `/refresh` | cookie | Rotates the refresh token, returns a new `accessToken`. |
| GET | `/me` | ✓ | Current user profile. |
| GET | `/verify-email?token=` | — | Confirms email via a signed token. |
| POST | `/forgot-password` | — | Always returns 200 (doesn't leak registered emails). |
| POST | `/reset-password` | — | `{ token, password }`. |

## Users — `/users`
| Method | Path | Auth | Description |
|---|---|---|---|
| PATCH | `/me` | ✓ | Update name/phone/address/location. |
| GET | `/:id` | ✓ | Public profile fields for any user. |

## Hospitals — `/hospitals`
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/` | — | List, filter by `?city=`. |
| GET | `/nearby?lng=&lat=&bedType=&bloodGroup=&maxDistanceKm=` | — | **Intelligent matching** — ranked by distance + bed + blood + emergency score. |
| GET | `/nearby-blood?lng=&lat=&bloodGroup=` | — | Same ranking, blood-only shortcut. |
| GET | `/:id` | — | Hospital detail. |
| POST | `/` | ✓ Admin | Create hospital. |
| PATCH / DELETE | `/:id` | ✓ Admin | Update / deactivate. |

## Emergency — `/emergency`
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/` | — (public) | `{ lng, lat, requirementType: ICU_BED\|EMERGENCY_BED\|BLOOD\|BED_AND_BLOOD, bloodGroup? }` → top 5 ranked hospitals within 50km. No login required by design. |

## Beds — `/beds`
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/available` | — | `?hospital=&bedType=` |
| GET | `/hospital/:hospitalId` | — | All beds at a hospital. |
| GET | `/:id` | — | Bed detail. |
| GET | `/` | — | Paginated, filterable list. |
| POST | `/` | ✓ Admin/HospitalStaff | Create bed. |
| PATCH | `/:id` | ✓ Admin/HospitalStaff | Update bed. |
| PATCH | `/:id/status` | ✓ Admin/HospitalStaff | Change status — emits `bed:reserved`/`bed:occupied`/`bed:released` to the hospital's room. |
| DELETE | `/:id` | ✓ Admin/HospitalStaff | Remove bed. |

## Bed Requests — `/bed-requests`
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/` | ✓ | Submit a bed request. |
| GET | `/pending` | ✓ Admin/HospitalStaff | Requests awaiting review, sorted by emergency + urgency. |
| GET | `/` | ✓ | Your own requests. |
| GET | `/:id` | ✓ owner/staff | Detail. |
| PATCH | `/:id/cancel` | ✓ owner | Cancel a pending request. |
| PATCH | `/:id/approve` | ✓ staff | Reserves a matching bed. |
| PATCH | `/:id/reject` | ✓ staff | `{ reason }`. |
| PATCH | `/:id/allocate` | ✓ staff | Checks the patient into the reserved bed. |

## Donors — `/donors`
| Method | Path | Auth | Description |
|---|---|---|---|
| GET / PATCH | `/profile` | ✓ | Donor profile (blood group, DOB, weight, location). |

## Donations — `/donations`
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/` | ✓ | Submit a donation (with preliminary screening answers). |
| GET | `/` | ✓ | Your own donation history. |
| GET | `/:id` | ✓ owner/staff | Detail. |
| PATCH | `/:id/cancel` | ✓ owner | Cancel while pending. |
| GET | `/pending` | ✓ Admin/BloodStaff | Queue for review. |
| PATCH | `/:id/verify` | ✓ staff | Marks `UNDER_REVIEW`. |
| PATCH | `/:id/approve` | ✓ staff | Sets `ELIGIBLE`, auto-creates a `BloodUnit`, updates inventory. |
| PATCH | `/:id/reject` | ✓ staff | Sets `INELIGIBLE`. |

## Receivers — `/receivers`
| Method | Path | Auth | Description |
|---|---|---|---|
| GET / PATCH | `/profile` | ✓ | Receiver profile. |

## Blood — `/blood`
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/availability?hospital=&bloodGroup=` | — | Public stock check. |
| GET | `/inventory?hospital=` | — | Same, hospital-scoped. |
| GET | `/:bloodGroup` | — | Availability for one group across hospitals. |
| GET | `/units` | ✓ staff | Paginated raw units, filterable. |
| POST | `/units` | ✓ staff | Manual unit add (normally automatic on donation approval). |
| PATCH / DELETE | `/units/:id` | ✓ staff | Update / discard a unit. |
| GET | `/units/expiring?days=` | ✓ staff | Units expiring soon. |
| GET | `/units/low-stock` | ✓ staff | Inventory rows below `minimumThreshold`. |

## Blood Requests — `/blood-requests`
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/` | ✓ | Submit a blood request. |
| GET | `/pending` | ✓ staff | Queue, sorted by urgency. |
| GET | `/` | ✓ | Your own requests. |
| GET | `/:id` | ✓ owner/staff | Detail. |
| PATCH | `/:id/cancel` | ✓ owner | Cancel while pending. |
| PATCH | `/:id/approve` | ✓ staff | **FEFO-reserves** matching units; fails with 400 if stock is insufficient. |
| PATCH | `/:id/reject` | ✓ staff | `{ reason }`. |
| PATCH | `/:id/fulfill` | ✓ staff | Issues the reserved units. |

## Notifications — `/notifications`
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/` | ✓ | Paginated, includes `unread` count. |
| PATCH | `/:id/read` | ✓ | Mark one read. |
| PATCH | `/read-all` | ✓ | Mark all read. |

## Admin — `/admin` (Admin only)
| Method | Path | Description |
|---|---|---|
| GET | `/dashboard` | Aggregate counts across every domain. |
| GET | `/users` | `?role=&search=&page=&limit=` |
| PATCH / DELETE | `/users/:id` | Update / deactivate a user. |
| GET | `/reports/beds` \| `/blood` \| `/donations` \| `/requests` | Aggregation pipelines for the analytics dashboards. |
| GET | `/activity-logs` | Recent `AuditLog` entries. |

## Blockchain — `/blockchain` (any authenticated user)
| Method | Path | Description |
|---|---|---|
| GET | `/events` | Paginated hash-chain entries. |
| GET | `/events/:id` | One entry. |
| GET | `/verify/:id` | Re-walks the entire chain and returns `{ valid, length }` or `{ valid:false, brokenAt }`. |
| GET | `/transactions/:hash` | Look up by `blockHash`. |

---

## Error format

```json
{ "success": false, "message": "Human-readable message", "details": { } }
```
`details` carries Zod's flattened validation errors on 400s. Stack traces are included only when `NODE_ENV=development`.

## Rate limits

- General API: 300 requests / 15 min / IP
- `/auth/*` (login, register, password reset): 20 requests / 15 min / IP
