# Database Design

MongoDB via Mongoose. All `ObjectId` references use `ref` for `.populate()`. Geospatial fields use GeoJSON `Point` with a `2dsphere` index.

## Collections

### User
Core account for every person on the platform — donor, receiver, staff, or admin.

| Field | Type | Notes |
|---|---|---|
| name, email, password, phone | String | `password` is `select: false`, bcrypt-hashed (12 rounds) |
| role | enum `ADMIN,BLOOD_STAFF,HOSPITAL_STAFF,USER` | who they are in the system |
| userType | enum `DONOR,RECEIVER,BOTH,null` | what a `USER` role account uses the platform for |
| location | GeoJSON Point (2dsphere) | for future donor-proximity features |
| isVerified, isActive | Boolean | |

### RefreshToken
One row per issued refresh token. `tokenHash` (SHA-256, never the raw token) + TTL index on `expiresAt` for automatic cleanup; `revoked` flag set on logout/rotation.

### Hospital
`name, address, city, location (2dsphere), verified, isActive, staff[], createdBy`. Only verified, active hospitals appear in search/matching results.

### Bed
`hospital, bedNumber, bedType (GENERAL|ICU|NICU|EMERGENCY|PRIVATE|SEMI_PRIVATE|ISOLATION), status (AVAILABLE|RESERVED|OCCUPIED|MAINTENANCE|OUT_OF_SERVICE), currentPatient`. Unique index on `(hospital, bedNumber)`.

### BedRequest
`patient, hospital, bedType, urgency, reason, requiredFrom, status (PENDING|APPROVED|REJECTED|ALLOCATED|CANCELLED|COMPLETED), allocatedBed, isEmergency, blockchainTransaction`.

### DonorProfile
One-to-one with User. `bloodGroup, dateOfBirth, gender, weight, lastDonationDate, totalDonations, location (2dsphere), availabilityStatus`. `nextEligibleDate()` instance method enforces the ~90-day whole-blood donation interval.

### ReceiverProfile
One-to-one with User. `bloodGroup, emergencyContact{name,phone,relation}, location (2dsphere)`.

### Donation
The preliminary-screening → staff-review workflow. `donor, hospital, bloodGroup, donationDate, donationType, screeningAnswers{...}, declarationConfirmed, screeningStatus, eligibilityStatus (PENDING|ELIGIBLE|INELIGIBLE — staff-only), verificationStatus (PENDING|UNDER_REVIEW|APPROVED|REJECTED|COMPLETED|CANCELLED), bloodUnit, staffNotes, reviewedBy, blockchainTransaction`.

### BloodUnit
Created automatically when a `Donation` is approved. `unitId (auto: BU-XXXXXXXXXX), donation, donor, hospital, bloodGroup, collectionDate, expiryDate (+42 days), status (AVAILABLE|RESERVED|ISSUED|USED|EXPIRED|QUARANTINED|DISCARDED), verifiedBy`.

### BloodInventory
Denormalized per-`(hospital, bloodGroup)` counters (`unitsAvailable, unitsReserved, minimumThreshold`), kept in sync by `bloodInventoryService.adjustInventory()` every time a `BloodUnit`'s status changes — so availability reads never need to aggregate the (potentially large) `BloodUnit` collection.

### BloodRequest
`receiver, hospital, bloodGroup, unitsRequired, unitsAllocated, urgency, reason, requiredDate, status (PENDING|APPROVED|REJECTED|RESERVED|FULFILLED|CANCELLED), allocatedUnits[], reviewedBy, fulfilledBy, blockchainTransaction`.

### Notification
`user, type (enum of ~11 notification types), title, message, isRead, relatedEntity{entityType, entityId}`.

### AuditLog
Generic append-only log for admin-facing activity feeds. `eventType, entityType, entityId, performedBy, summary (Mixed — non-PII only), blockchainTransaction`.

### BlockchainTransaction
One link in the hash-chain. `eventId, eventType, dataHash (SHA-256 of the event summary), previousHash, blockHash (unique), onChainTxHash (only set when BLOCKCHAIN_MODE=onchain), network, timestamp`. See `docs/blockchain/BLOCKCHAIN_DESIGN.md` for exactly what is/isn't hashed.

## Relationships at a glance

```
User 1─1 DonorProfile          User 1─1 ReceiverProfile
User 1─* Donation               User 1─* BloodRequest
User 1─* BedRequest              Hospital 1─* Bed
Hospital 1─* BloodUnit          Hospital 1─* BloodInventory (per blood group)
Donation 1─1 BloodUnit (once approved)
BloodRequest *─* BloodUnit (via allocatedUnits[])
```

## Indexing strategy

- `2dsphere` on every `location` field (User, Hospital, DonorProfile, ReceiverProfile) — powers `$near` queries for hospital/donor proximity search.
- Compound `(hospital, bloodGroup, status)` on `BloodUnit` and unique `(hospital, bloodGroup)` on `BloodInventory` — the two hottest read paths (availability check, FEFO reservation).
- `expireAfterSeconds: 0` TTL index on `RefreshToken.expiresAt` — expired tokens self-delete, no cron needed for that part.
- `(user, isRead, createdAt)` on `Notification` — powers the unread-count badge and the notification feed in one query shape.
