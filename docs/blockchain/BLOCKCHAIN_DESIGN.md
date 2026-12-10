# Blockchain Audit Trail Design

## Why a hash-chain, and why it's simulated by default

MediSync Care needs every donation, allocation, and fulfillment event to be **tamper-evident** — hospitals, donors, and regulators should be able to independently confirm that history hasn't been rewritten. A full public/consortium blockchain deployment is heavy infrastructure most hospital IT teams won't have on day one, so the default (`BLOCKCHAIN_MODE=simulated`) implements the same tamper-evidence property with **zero external dependencies**: a SHA-256 hash chain stored in MongoDB.

This is not a placeholder that "would be replaced by real blockchain later" — it *is* the real mechanism. An on-chain anchor (below) is an optional, additive layer for teams that want an additional, independently-hosted witness.

## How the chain works

Every audit-worthy event (`recordEvent(eventType, summary)` in `server/services/blockchain/blockchainService.js`) produces one `BlockchainTransaction`:

```
dataHash     = SHA256(canonicalize(summary))
previousHash = blockHash of the most recent transaction (or a fixed genesis hash)
blockHash    = SHA256(previousHash + ":" + dataHash + ":" + eventId + ":" + timestamp)
```

Because each block's hash depends on the previous block's hash, changing **any** past record changes that record's `blockHash`, which no longer matches what the *next* record's `previousHash` expects — breaking the chain from that point forward. `verifyChain()` re-walks every transaction in order and recomputes each hash to confirm nothing has been altered; `tests/integration/blockchain.test.js` demonstrates this by tampering with a stored record and confirming `verifyChain()` correctly flags it.

## What is — and is never — hashed

`summary` objects passed to `recordEvent()` contain **only**: entity IDs, statuses, blood groups, unit counts, hospital IDs, and timestamps. They never contain a name, email, phone number, address, or free-text field. This is a deliberate constraint enforced by convention at every call site (see `donationService`, `bloodRequestService`, `bedRequestService`, `bloodUnitService`) — a hash-chain is effectively append-only, so it must never become an unerasable shadow copy of personal data.

## Events currently recorded

`DONATION_CREATED`, `DONATION_APPROVED`, `DONATION_REJECTED`, `BLOOD_UNIT_ADDED`, `BLOOD_UNIT_ISSUED`, `BLOOD_REQUEST_CREATED`, `BLOOD_REQUEST_APPROVED`, `BED_REQUEST_APPROVED`, `BED_ALLOCATED`.

## Optional on-chain anchoring

Setting `BLOCKCHAIN_MODE=onchain` (plus `BLOCKCHAIN_RPC_URL`, `BLOCKCHAIN_PRIVATE_KEY`, `BLOCKCHAIN_CONTRACT_ADDRESS`) makes `recordEvent()` additionally submit each `blockHash` to the `ResourceAudit` smart contract (`/blockchain/contracts/ResourceAudit.sol`) via `onChainAdapter.js`. The contract stores **only** the 32-byte hash, the sender address, and a block timestamp — never the underlying event data — so it can act as an independent, third-party-verifiable witness to "this hash existed at this time" without ever becoming a second copy of any application data. If the on-chain submission fails (RPC down, out of gas, etc.), the simulated chain entry is still written — on-chain anchoring is additive, never a single point of failure for the audit trail itself.

To deploy the contract yourself:

```bash
cd blockchain
npm install
npx hardhat compile
npx hardhat node                    # local test chain, separate terminal
npm run deploy:local
# copy the printed contract address into server/.env as BLOCKCHAIN_CONTRACT_ADDRESS
```

## Verifying a specific event from the UI

Admin → Audit Trail → **Verify Chain Integrity** calls `GET /api/v1/blockchain/verify/:id`, which re-walks the entire chain (not just the one record) and reports either `{ valid: true, length }` or `{ valid: false, brokenAt: <eventId> }`.
