# Security Specification — 36 Candles & A Cold Case

## 1. Data Invariants
1. **PII Isolation (`rsvps`)**: Guest contact details (`contact`) and dietary notes (`dietaryNotes`) are strictly private. Only the owning verified user (`rsvpId == request.auth.uid`) or the verified Host Admin (`tdwspurs4@gmail.com`) may `get` or `list` an RSVP document.
2. **Exclusive Character Ownership (`characterClaims`)**: Each of the 15 Prime Suspects is keyed by its deterministic `characterId`. Once created, another guest cannot overwrite, update, or delete someone else's claim.
3. **Referential Integrity**: A `characterClaims` document cannot be created unless the referenced `rsvps/{rsvpId}` document already exists in Firestore and belongs to the claiming user (or Host Admin).
4. **Immutable Identity & Server Timestamps**: `uid`, `createdAt`, `claimedByUid`, and `claimedAt` are immutable after creation and validated strictly against `request.time`.
5. **No Shadow Fields or Oversized Payloads**: Every collection enforces `hasAll` + `hasOnly` on `create`, `affectedKeys().hasOnly(...)` on `update`, strict `isValidId()` regex guards on path IDs, and `.size()` caps on every string.
6. **Verified Identity**: All writes require `request.auth != null && request.auth.token.email_verified == true`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **PII Scraping (`rsvps` get as non-owner)**: Authenticated Guest B attempts `get('/rsvps/guestA')` -> `PERMISSION_DENIED`.
2. **Unscoped List Query (`rsvps` list without owner filter)**: Authenticated Guest B attempts `list('/rsvps')` -> `PERMISSION_DENIED`.
3. **Identity Spoofing (`rsvps` create with foreign UID)**: Guest A attempts `create('/rsvps/guestA', { uid: 'guestB', ... })` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection (`rsvps` create with `isAdmin: true`)**: Guest A includes extra key `isAdmin: true` -> `PERMISSION_DENIED`.
5. **Email Spoofing (unverified admin email)**: Token has `email: 'tdwspurs4@gmail.com'` with `email_verified: false` -> `PERMISSION_DENIED`.
6. **Hijacking Another Guest's Character (`characterClaims` update/delete)**: Guest B attempts to delete or overwrite `characterClaims/superintendent` owned by Guest A -> `PERMISSION_DENIED`.
7. **Orphan Character Claim (no RSVP exists)**: Guest C attempts to create `characterClaims/head-principal` without an existing `/rsvps/guestC` -> `PERMISSION_DENIED`.
8. **Client Timestamp Forgery**: Guest A submits `createdAt: new Date('2020-01-01')` instead of `serverTimestamp()` -> `PERMISSION_DENIED`.
9. **ID Poisoning**: Guest A attempts to write `/rsvps/../../etc/passwd` or a 200-char ID -> `PERMISSION_DENIED`.
10. **Value Poisoning (oversized dietaryNotes)**: Guest A sends a 10,000-char string in `dietaryNotes` -> `PERMISSION_DENIED`.
11. **Immutable Field Tampering**: Guest A attempts to update `rsvps/guestA` changing `createdAt` or `uid` -> `PERMISSION_DENIED`.
12. **Self-Privilege Escalation (`admins` create)**: Guest A attempts to create `/admins/guestA` -> `PERMISSION_DENIED`.
