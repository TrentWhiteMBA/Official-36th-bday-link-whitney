import { useCallback, useEffect, useMemo, useState } from 'react';
import { getCharacterById, type CharacterRole } from '../data/characters';

export const HOST_ADMIN_PIN = '4028';
const STORAGE_KEY = 'whitney_36candles_mystery_v1';

export interface RsvpRecord {
  id: string;
  fullName: string;
  contact: string;
  attending: 'yes' | 'no';
  guestCount?: number;
  plusOneName?: string;
  dressCodeConfirmed?: boolean;
  rolePreference?: string;
  dietaryNotes: string;
  claimedCharacterId: string;
  claimedCharacterTitle: string;
  createdAt: string;
  updatedAt: string;
}

export interface CharacterClaimRecord {
  characterId: string;
  characterTitle: string;
  pool: 'suspect' | 'detective';
  claimedByRsvpId: string;
  claimedByName: string;
  claimedAt: string;
}

export interface RsvpFormInput {
  fullName: string;
  contact: string;
  attending: 'yes' | 'no';
  guestCount?: number;
  plusOneName?: string;
  dressCodeConfirmed?: boolean;
  rolePreference?: string;
  dietaryNotes: string;
}

interface PersistedState {
  version: number;
  rsvps: RsvpRecord[];
  claimsMap: Record<string, CharacterClaimRecord>;
  activeGuestId: string | null;
}

const DEFAULT_STATE: PersistedState = {
  version: 1,
  rsvps: [],
  claimsMap: {},
  activeGuestId: null,
};

function loadState(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const rsvps = Array.isArray(parsed.rsvps) ? parsed.rsvps : [];
    const claimsMap =
      parsed.claimsMap && typeof parsed.claimsMap === 'object'
        ? parsed.claimsMap
        : {};
    const activeGuestId =
      typeof parsed.activeGuestId === 'string' &&
      rsvps.some((r) => r.id === parsed.activeGuestId)
        ? parsed.activeGuestId
        : null;
    return {
      version: 1,
      rsvps,
      claimsMap,
      activeGuestId,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveState(next: PersistedState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function useLocalMysteryStore() {
  const [state, setState] = useState<PersistedState>(() => loadState());

  // Persist to localStorage on every state update
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Sync changes if another browser tab updates localStorage
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setState(loadState());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const activeGuest = useMemo(
    () => state.rsvps.find((r) => r.id === state.activeGuestId) ?? null,
    [state.rsvps, state.activeGuestId]
  );

  const submitRsvp = useCallback((input: RsvpFormInput): RsvpRecord => {
    const fullName = input.fullName.trim().slice(0, 80);
    const contact = input.contact.trim().slice(0, 120);
    const dietaryNotes = input.dietaryNotes.trim().slice(0, 300);
    const guestCount = Math.max(1, Math.min(4, Number(input.guestCount) || 1));
    const plusOneName =
      guestCount > 1 ? (input.plusOneName ?? '').trim().slice(0, 80) : '';
    const dressCodeConfirmed = Boolean(input.dressCodeConfirmed ?? true);
    const rolePreference = (input.rolePreference ?? '').trim();

    if (fullName.length < 2) {
      throw new Error('Please enter your full name (at least 2 characters).');
    }
    if (contact.length < 3) {
      throw new Error('Please enter a valid phone number or email address.');
    }

    const now = new Date().toISOString();
    let savedRecord: RsvpRecord | null = null;

    setState((prev) => {
      const existing = prev.activeGuestId
        ? prev.rsvps.find((r) => r.id === prev.activeGuestId)
        : prev.rsvps.find(
            (r) =>
              r.contact.toLowerCase() === contact.toLowerCase() &&
              r.fullName.toLowerCase() === fullName.toLowerCase()
          );

      const guestId = existing ? existing.id : makeId('guest');
      const nextClaims = { ...prev.claimsMap };
      let claimedCharacterId = existing?.claimedCharacterId ?? '';
      let claimedCharacterTitle = existing?.claimedCharacterTitle ?? '';

      // If attending yes and a specific open role was selected in RSVP, claim it automatically
      if (input.attending === 'yes' && rolePreference && rolePreference !== 'browse') {
        const preferredChar = getCharacterById(rolePreference);
        if (preferredChar) {
          const currentHolder = nextClaims[preferredChar.id];
          if (!currentHolder || currentHolder.claimedByRsvpId === guestId) {
            if (
              claimedCharacterId &&
              claimedCharacterId !== preferredChar.id &&
              nextClaims[claimedCharacterId]?.claimedByRsvpId === guestId
            ) {
              delete nextClaims[claimedCharacterId];
            }
            nextClaims[preferredChar.id] = {
              characterId: preferredChar.id,
              characterTitle: preferredChar.title,
              pool: preferredChar.pool,
              claimedByRsvpId: guestId,
              claimedByName: fullName,
              claimedAt: now,
            };
            claimedCharacterId = preferredChar.id;
            claimedCharacterTitle = preferredChar.title;
          }
        }
      } else if (
        claimedCharacterId &&
        nextClaims[claimedCharacterId]?.claimedByRsvpId === guestId
      ) {
        nextClaims[claimedCharacterId] = {
          ...nextClaims[claimedCharacterId],
          claimedByName: fullName,
        };
      }

      if (existing) {
        const updated: RsvpRecord = {
          ...existing,
          fullName,
          contact,
          attending: input.attending,
          guestCount,
          plusOneName,
          dressCodeConfirmed,
          rolePreference,
          dietaryNotes,
          claimedCharacterId,
          claimedCharacterTitle,
          updatedAt: now,
        };
        savedRecord = updated;

        return {
          ...prev,
          rsvps: prev.rsvps.map((r) => (r.id === updated.id ? updated : r)),
          claimsMap: nextClaims,
          activeGuestId: updated.id,
        };
      }

      const created: RsvpRecord = {
        id: guestId,
        fullName,
        contact,
        attending: input.attending,
        guestCount,
        plusOneName,
        dressCodeConfirmed,
        rolePreference,
        dietaryNotes,
        claimedCharacterId,
        claimedCharacterTitle,
        createdAt: now,
        updatedAt: now,
      };
      savedRecord = created;

      return {
        ...prev,
        rsvps: [...prev.rsvps, created],
        claimsMap: nextClaims,
        activeGuestId: created.id,
      };
    });

    const preferredChar =
      input.attending === 'yes' && rolePreference && rolePreference !== 'browse'
        ? getCharacterById(rolePreference)
        : undefined;

    return (
      savedRecord ?? {
        id: makeId('guest'),
        fullName,
        contact,
        attending: input.attending,
        guestCount,
        plusOneName,
        dressCodeConfirmed,
        rolePreference,
        dietaryNotes,
        claimedCharacterId: preferredChar?.id ?? '',
        claimedCharacterTitle: preferredChar?.title ?? '',
        createdAt: now,
        updatedAt: now,
      }
    );
  }, []);

  const switchToNewGuest = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeGuestId: null,
    }));
  }, []);

  const claimCharacter = useCallback(
    (character: CharacterRole): { ok: boolean; message: string } => {
      if (!activeGuest) {
        return { ok: false, message: 'Complete your RSVP before claiming a role.' };
      }
      if (activeGuest.attending !== 'yes') {
        return {
          ok: false,
          message: 'Switch your RSVP to Attending to claim a suspect role.',
        };
      }
      const existingClaim = state.claimsMap[character.id];
      if (existingClaim && existingClaim.claimedByRsvpId !== activeGuest.id) {
        return {
          ok: false,
          message: `${character.title} is already claimed by ${existingClaim.claimedByName}.`,
        };
      }
      if (activeGuest.claimedCharacterId === character.id) {
        return { ok: true, message: `You already hold ${character.title}.` };
      }

      const now = new Date().toISOString();
      setState((prev) => {
        const guest = prev.rsvps.find((r) => r.id === prev.activeGuestId);
        if (!guest) return prev;
        const alreadyTaken = prev.claimsMap[character.id];
        if (alreadyTaken && alreadyTaken.claimedByRsvpId !== guest.id) {
          return prev;
        }

        const nextClaims = { ...prev.claimsMap };
        if (
          guest.claimedCharacterId &&
          nextClaims[guest.claimedCharacterId]?.claimedByRsvpId === guest.id
        ) {
          delete nextClaims[guest.claimedCharacterId];
        }

        nextClaims[character.id] = {
          characterId: character.id,
          characterTitle: character.title,
          pool: character.pool,
          claimedByRsvpId: guest.id,
          claimedByName: guest.fullName,
          claimedAt: now,
        };

        const nextRsvps = prev.rsvps.map((r) =>
          r.id === guest.id
            ? {
                ...r,
                claimedCharacterId: character.id,
                claimedCharacterTitle: character.title,
                updatedAt: now,
              }
            : r
        );

        return {
          ...prev,
          rsvps: nextRsvps,
          claimsMap: nextClaims,
        };
      });

      return {
        ok: true,
        message: `Sealed! ${character.title} is now claimed by ${activeGuest.fullName}.`,
      };
    },
    [activeGuest, state.claimsMap]
  );

  const releaseMyCharacter = useCallback(() => {
    const now = new Date().toISOString();
    setState((prev) => {
      const guest = prev.rsvps.find((r) => r.id === prev.activeGuestId);
      if (!guest || !guest.claimedCharacterId) return prev;

      const nextClaims = { ...prev.claimsMap };
      if (nextClaims[guest.claimedCharacterId]?.claimedByRsvpId === guest.id) {
        delete nextClaims[guest.claimedCharacterId];
      }

      return {
        ...prev,
        claimsMap: nextClaims,
        rsvps: prev.rsvps.map((r) =>
          r.id === guest.id
            ? {
                ...r,
                claimedCharacterId: '',
                claimedCharacterTitle: '',
                updatedAt: now,
              }
            : r
        ),
      };
    });
  }, []);

  const adminUnlockCharacter = useCallback((characterId: string) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const claim = prev.claimsMap[characterId];
      if (!claim) return prev;
      const nextClaims = { ...prev.claimsMap };
      delete nextClaims[characterId];

      return {
        ...prev,
        claimsMap: nextClaims,
        rsvps: prev.rsvps.map((r) =>
          r.id === claim.claimedByRsvpId
            ? {
                ...r,
                claimedCharacterId: '',
                claimedCharacterTitle: '',
                updatedAt: now,
              }
            : r
        ),
      };
    });
  }, []);

  const adminReassignGuest = useCallback(
    (rsvpId: string, targetCharacterId: string) => {
      const now = new Date().toISOString();
      setState((prev) => {
        const guest = prev.rsvps.find((r) => r.id === rsvpId);
        if (!guest) return prev;
        if (guest.claimedCharacterId === targetCharacterId) return prev;

        const nextClaims = { ...prev.claimsMap };

        // Release guest's old role
        if (
          guest.claimedCharacterId &&
          nextClaims[guest.claimedCharacterId]?.claimedByRsvpId === guest.id
        ) {
          delete nextClaims[guest.claimedCharacterId];
        }

        // Check if target role was held by someone else
        const displacedId =
          targetCharacterId && nextClaims[targetCharacterId]
            ? nextClaims[targetCharacterId].claimedByRsvpId
            : null;

        const targetChar = targetCharacterId
          ? getCharacterById(targetCharacterId)
          : undefined;

        if (targetChar) {
          nextClaims[targetChar.id] = {
            characterId: targetChar.id,
            characterTitle: targetChar.title,
            pool: targetChar.pool,
            claimedByRsvpId: guest.id,
            claimedByName: guest.fullName,
            claimedAt: now,
          };
        }

        const nextRsvps = prev.rsvps.map((r) => {
          if (r.id === guest.id) {
            return {
              ...r,
              claimedCharacterId: targetChar ? targetChar.id : '',
              claimedCharacterTitle: targetChar ? targetChar.title : '',
              updatedAt: now,
            };
          }
          if (displacedId && r.id === displacedId) {
            return {
              ...r,
              claimedCharacterId: '',
              claimedCharacterTitle: '',
              updatedAt: now,
            };
          }
          return r;
        });

        return {
          ...prev,
          rsvps: nextRsvps,
          claimsMap: nextClaims,
        };
      });
    },
    []
  );

  const adminAddManualGuest = useCallback((input: RsvpFormInput) => {
    const fullName = input.fullName.trim().slice(0, 80);
    const contact = input.contact.trim().slice(0, 120);
    const dietaryNotes = input.dietaryNotes.trim().slice(0, 300);
    if (fullName.length < 2) {
      throw new Error('Guest name must be at least 2 characters.');
    }
    if (contact.length < 3) {
      throw new Error('Phone or email is required.');
    }
    const now = new Date().toISOString();
    const record: RsvpRecord = {
      id: makeId('guest'),
      fullName,
      contact,
      attending: input.attending,
      dietaryNotes,
      claimedCharacterId: '',
      claimedCharacterTitle: '',
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      rsvps: [...prev.rsvps, record],
    }));
  }, []);

  const adminDeleteRsvp = useCallback((rsvpId: string) => {
    setState((prev) => {
      const target = prev.rsvps.find((r) => r.id === rsvpId);
      const nextClaims = { ...prev.claimsMap };
      if (
        target?.claimedCharacterId &&
        nextClaims[target.claimedCharacterId]?.claimedByRsvpId === rsvpId
      ) {
        delete nextClaims[target.claimedCharacterId];
      }
      return {
        ...prev,
        rsvps: prev.rsvps.filter((r) => r.id !== rsvpId),
        claimsMap: nextClaims,
        activeGuestId: prev.activeGuestId === rsvpId ? null : prev.activeGuestId,
      };
    });
  }, []);

  const exportBackupJson = useCallback(() => {
    const payload = {
      version: 1,
      event: '36 Candles & A Cold Case',
      exportedAt: new Date().toISOString(),
      rsvps: state.rsvps,
      claimsMap: state.claimsMap,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '36-candles-backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [state.rsvps, state.claimsMap]);

  const importBackupJson = useCallback(
    (jsonText: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(jsonText) as {
          rsvps?: unknown;
          claimsMap?: unknown;
        };
        if (!Array.isArray(parsed.rsvps)) {
          return { ok: false, message: 'Backup JSON is missing the rsvps array.' };
        }
        const safeRsvps: RsvpRecord[] = [];
        for (const item of parsed.rsvps) {
          if (!item || typeof item !== 'object') continue;
          const obj = item as Record<string, unknown>;
          const id = String(obj.id ?? makeId('guest'));
          const fullName = String(obj.fullName ?? '').trim().slice(0, 80);
          const contact = String(obj.contact ?? '').trim().slice(0, 120);
          if (!fullName) continue;
          safeRsvps.push({
            id,
            fullName,
            contact: contact || 'N/A',
            attending: obj.attending === 'no' ? 'no' : 'yes',
            dietaryNotes: String(obj.dietaryNotes ?? '').slice(0, 300),
            claimedCharacterId: String(obj.claimedCharacterId ?? ''),
            claimedCharacterTitle: String(obj.claimedCharacterTitle ?? ''),
            createdAt: String(obj.createdAt ?? new Date().toISOString()),
            updatedAt: String(obj.updatedAt ?? new Date().toISOString()),
          });
        }

        const safeClaims: Record<string, CharacterClaimRecord> = {};
        if (parsed.claimsMap && typeof parsed.claimsMap === 'object') {
          for (const [key, value] of Object.entries(
            parsed.claimsMap as Record<string, unknown>
          )) {
            if (!value || typeof value !== 'object') continue;
            const c = value as Record<string, unknown>;
            const char = getCharacterById(key);
            if (!char) continue;
            safeClaims[key] = {
              characterId: char.id,
              characterTitle: char.title,
              pool: char.pool,
              claimedByRsvpId: String(c.claimedByRsvpId ?? ''),
              claimedByName: String(c.claimedByName ?? 'Guest').slice(0, 80),
              claimedAt: String(c.claimedAt ?? new Date().toISOString()),
            };
          }
        }

        setState((prev) => ({
          version: 1,
          rsvps: safeRsvps,
          claimsMap: safeClaims,
          activeGuestId: safeRsvps.some((r) => r.id === prev.activeGuestId)
            ? prev.activeGuestId
            : null,
        }));

        return {
          ok: true,
          message: `Restored ${safeRsvps.length} RSVPs and ${Object.keys(safeClaims).length} claimed roles.`,
        };
      } catch {
        return { ok: false, message: 'Invalid JSON file. Please select a valid backup.' };
      }
    },
    []
  );

  return {
    rsvps: state.rsvps,
    claimsMap: state.claimsMap,
    activeGuest,
    submitRsvp,
    switchToNewGuest,
    claimCharacter,
    releaseMyCharacter,
    adminUnlockCharacter,
    adminReassignGuest,
    adminAddManualGuest,
    adminDeleteRsvp,
    exportBackupJson,
    importBackupJson,
  };
}
