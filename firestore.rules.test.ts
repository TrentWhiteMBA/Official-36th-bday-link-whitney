/**
 * Security Rules Verification Suite — Dirty Dozen Payloads
 * Run with Firebase Emulator Suite (`@firebase/rules-unit-testing`) when validating rules locally.
 */
export interface DirtyDozenCase {
  id: number;
  name: string;
  collection: 'rsvps' | 'characterClaims' | 'admins';
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  payload?: Record<string, unknown>;
}

export const DIRTY_DOZEN_TESTS: DirtyDozenCase[] = [
  { id: 1, name: 'PII get as non-owner', collection: 'rsvps', operation: 'get', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Unscoped rsvps list by non-admin', collection: 'rsvps', operation: 'list', expected: 'PERMISSION_DENIED' },
  {
    id: 3,
    name: 'Identity spoofing on rsvp create',
    collection: 'rsvps',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { uid: 'victim-uid', fullName: 'Spoof Guest', contact: 'x@y.com', attending: 'yes', dietaryNotes: '' },
  },
  {
    id: 4,
    name: 'Shadow field injection on rsvp create',
    collection: 'rsvps',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { uid: 'guest-a', fullName: 'Guest A', contact: 'a@b.com', attending: 'yes', dietaryNotes: '', isAdmin: true },
  },
  { id: 5, name: 'Unverified admin email spoof', collection: 'rsvps', operation: 'list', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Hijack claimed character by non-owner', collection: 'characterClaims', operation: 'delete', expected: 'PERMISSION_DENIED' },
  {
    id: 7,
    name: 'Orphan character claim without RSVP',
    collection: 'characterClaims',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { characterId: 'head-principal', characterTitle: 'Head Principal', pool: 'suspect', claimedByUid: 'no-rsvp-uid', claimedByName: 'Ghost', rsvpId: 'no-rsvp-uid', status: 'claimed' },
  },
  {
    id: 8,
    name: 'Client timestamp forgery',
    collection: 'rsvps',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { uid: 'guest-a', fullName: 'Guest A', contact: 'a@b.com', attending: 'yes', dietaryNotes: '', createdAt: '2020-01-01T00:00:00Z' },
  },
  { id: 9, name: 'Path ID poisoning (>128 chars or invalid chars)', collection: 'rsvps', operation: 'create', expected: 'PERMISSION_DENIED' },
  {
    id: 10,
    name: 'Oversized dietaryNotes (>300 chars)',
    collection: 'rsvps',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { dietaryNotes: 'x'.repeat(500) },
  },
  {
    id: 11,
    name: 'Immutable createdAt tampering on update',
    collection: 'rsvps',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { createdAt: '2025-01-01T00:00:00Z' },
  },
  {
    id: 12,
    name: 'Self-privilege escalation on admins collection',
    collection: 'admins',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { email: 'attacker@example.com', role: 'host' },
  },
];
