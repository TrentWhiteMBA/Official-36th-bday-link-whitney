import { useMemo, useRef, useState } from 'react';
import {
  ALL_CHARACTERS,
  EVENT_DETAILS,
  getCharacterById,
  INVESTIGATOR_SLOTS,
  PRIME_SUSPECTS,
} from '../data/characters';
import {
  HOST_ADMIN_PIN,
  type CharacterClaimRecord,
  type RsvpFormInput,
  type RsvpRecord,
} from '../hooks/useLocalMysteryStore';
import { FiligreeCorners, GoldStarburst, UiIcon } from './CrestAndFiligree';

interface HostAdminPanelProps {
  adminUnlocked: boolean;
  onUnlockAdmin: () => void;
  onLockAdmin: () => void;
  onClose: () => void;
  allRsvps: RsvpRecord[];
  claimsMap: Record<string, CharacterClaimRecord>;
  onUnlockCharacter: (characterId: string) => void;
  onReassignGuest: (rsvpId: string, characterId: string) => void;
  onAddManualGuest: (input: RsvpFormInput) => void;
  onDeleteRsvp: (rsvpId: string) => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => { ok: boolean; message: string };
}

function escapeCsvCell(val: string): string {
  const clean = val.replace(/\r?\n/g, ' ').trim();
  if (clean.includes(',') || clean.includes('"')) {
    return `"${clean.replace(/"/g, '""')}"`;
  }
  return clean;
}

export function HostAdminPanel({
  adminUnlocked,
  onUnlockAdmin,
  onLockAdmin,
  onClose,
  allRsvps,
  claimsMap,
  onUnlockCharacter,
  onReassignGuest,
  onAddManualGuest,
  onDeleteRsvp,
  onExportJson,
  onImportJson,
}: HostAdminPanelProps) {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'rsvps' | 'roles'>('rsvps');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newContact, setNewContact] = useState('');
  const [newAttending, setNewAttending] = useState<'yes' | 'no'>('yes');
  const [newDietary, setNewDietary] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stats = useMemo(() => {
    const attendingYes = allRsvps.filter((r) => r.attending === 'yes').length;
    const attendingNo = allRsvps.filter((r) => r.attending === 'no').length;
    const suspectsClaimed = PRIME_SUSPECTS.filter((c) => claimsMap[c.id]).length;
    const investigatorsClaimed = INVESTIGATOR_SLOTS.filter(
      (c) => claimsMap[c.id]
    ).length;
    return {
      totalRsvps: allRsvps.length,
      attendingYes,
      attendingNo,
      suspectsClaimed,
      investigatorsClaimed,
    };
  }, [allRsvps, claimsMap]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPinError(null);
    if (pinInput.trim() !== HOST_ADMIN_PIN) {
      setPinError('Incorrect PIN. Please enter Trent’s 4-digit host PIN.');
      return;
    }
    setPinInput('');
    onUnlockAdmin();
  };

  const handlePinDigit = (digit: string) => {
    setPinError(null);
    if (pinInput.length < 4) {
      setPinInput((prev) => prev + digit);
    }
  };

  const handleCopyRoster = async () => {
    const header = `${EVENT_DETAILS.title} — Guest & Character Roster (${EVENT_DETAILS.dateLine})`;
    const lines = allRsvps.map((r) => {
      const char = r.claimedCharacterId
        ? getCharacterById(r.claimedCharacterId)
        : undefined;
      const roleLabel = char ? `${char.number}. ${char.title}` : 'Unassigned';
      const status = r.attending === 'yes' ? 'Attending' : 'Regrets';
      const diet = r.dietaryNotes ? ` | Dietary: ${r.dietaryNotes}` : '';
      return `- ${r.fullName} (${status}) -> ${roleLabel} | ${r.contact}${diet}`;
    });
    const text = [header, '', ...(lines.length ? lines : ['No RSVPs recorded yet.'])].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setStatusMsg('Copied full guest-to-character roster to clipboard.');
    } catch {
      setStatusMsg('Unable to access clipboard — use Download CSV instead.');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Guest Name',
      'Attending',
      'Guest Count',
      'Plus-One Name',
      'Yellow Accent Confirmed',
      'Contact',
      'Dietary Notes',
      'Role Number',
      'Assigned Character',
      'Pool',
      'Yellow Accent Tip',
    ];
    const lines = [headers.map(escapeCsvCell).join(',')];

    for (const r of allRsvps) {
      const char = r.claimedCharacterId
        ? getCharacterById(r.claimedCharacterId)
        : undefined;
      lines.push(
        [
          r.fullName,
          r.attending === 'yes' ? 'Yes' : 'No',
          String(r.guestCount ?? 1),
          r.plusOneName || '',
          r.attending === 'yes'
            ? r.dressCodeConfirmed !== false
              ? 'Yes'
              : 'No'
            : 'N/A',
          r.contact,
          r.dietaryNotes || 'None',
          char ? char.number : '',
          char ? char.title : 'Unassigned',
          char
            ? char.pool === 'suspect'
              ? 'Prime Suspect'
              : 'Investigator'
            : '',
          char ? char.accentPiece : '',
        ]
          .map(escapeCsvCell)
          .join(',')
      );
    }

    const blob = new Blob([lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '36-candles-cold-case-roster.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatusMsg('Downloaded CSV guest roster.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImportJson(String(reader.result ?? ''));
      setStatusMsg(result.message);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      onAddManualGuest({
        fullName: newName,
        contact: newContact,
        attending: newAttending,
        dietaryNotes: newDietary,
      });
      setNewName('');
      setNewContact('');
      setNewDietary('');
      setNewAttending('yes');
      setShowAddForm(false);
      setStatusMsg('Added guest to RSVP list.');
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Unable to add guest.');
    }
  };

  // ================= PIN LOCK SCREEN (PIN: 4028) =================
  if (!adminUnlocked) {
    return (
      <section className="mx-auto w-full max-w-md px-4 py-10">
        <div className="relative rounded-3xl bg-[#0B221B]/95 frame-gold-double p-7 sm:p-8 text-center">
          <FiligreeCorners size={26} inset="inset-2.5" />

          <div className="relative z-10">
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#164536] via-[#0D2B22] to-[#071611] border-2 border-[#F5D36A] text-[#FFE885] mx-auto flex items-center justify-center shadow-[0_0_20px_rgba(245,198,56,0.45)]">
              <UiIcon name="key" className="w-6 h-6 drop-shadow-[0_0_6px_rgba(255,216,84,0.7)]" />
              <GoldStarburst size={18} className="absolute -top-2 -right-2" delay="0.4s" />
            </div>

            <p className="text-xs tracking-[0.2em] text-[#D4AF37] font-medium mt-4">
              Host Admin · Trent
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF6EC] mt-1">
              Enter Host PIN
            </h1>
            <p className="text-xs sm:text-sm text-[#FAF6EC]/72 mt-2 leading-relaxed">
              Unlock to view all RSVPs, reassign or unlock suspect roles, copy or
              download the final roster, and export/import JSON backups.
            </p>

            <form onSubmit={handlePinSubmit} className="mt-6 space-y-4">
              <div className="flex items-center justify-center gap-3">
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className={`w-12 h-14 rounded-xl border flex items-center justify-center font-mono-tabular text-xl font-bold transition-colors ${
                      pinInput.length > idx
                        ? 'bg-[#133B2F] border-[#F5B800] text-[#F5B800]'
                        : 'bg-[#071611] border-[#D4AF37]/35 text-[#FAF6EC]/35'
                    }`}
                  >
                    {pinInput.length > idx ? '•' : ''}
                  </div>
                ))}
              </div>

              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                aria-label="4-digit Host Admin PIN"
                value={pinInput}
                onChange={(e) => {
                  setPinError(null);
                  setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                }}
                placeholder="Type 4-digit PIN"
                className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#071611] border border-[#D4AF37]/35 text-center font-mono-tabular tracking-[0.4em] text-[#FAF6EC] placeholder:tracking-normal placeholder:text-[#FAF6EC]/35 text-sm focus:outline-none focus:border-[#F5B800]"
              />

              <div className="grid grid-cols-3 gap-2">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handlePinDigit(digit)}
                    className="min-h-[46px] rounded-xl bg-[#071611] border border-[#D4AF37]/30 text-[#FAF6EC] font-mono-tabular text-base font-semibold hover:border-[#F5B800] active:scale-95 transition-all cursor-pointer"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setPinInput('');
                    setPinError(null);
                  }}
                  className="min-h-[46px] rounded-xl bg-[#071611] border border-[#D4AF37]/25 text-xs font-medium text-[#FAF6EC]/70 hover:text-[#FAF6EC] cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => handlePinDigit('0')}
                  className="min-h-[46px] rounded-xl bg-[#071611] border border-[#D4AF37]/30 text-[#FAF6EC] font-mono-tabular text-base font-semibold hover:border-[#F5B800] active:scale-95 transition-all cursor-pointer"
                >
                  0
                </button>
                <button
                  type="button"
                  onClick={() => setPinInput((prev) => prev.slice(0, -1))}
                  className="min-h-[46px] rounded-xl bg-[#071611] border border-[#D4AF37]/25 text-xs font-medium text-[#FAF6EC]/70 hover:text-[#FAF6EC] cursor-pointer"
                >
                  Back
                </button>
              </div>

              {pinError && (
                <p
                  role="alert"
                  className="text-xs text-amber-300 bg-amber-950/55 border border-amber-500/40 rounded-xl px-4 py-2.5 text-left"
                >
                  {pinError}
                </p>
              )}

              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  disabled={pinInput.length !== 4}
                  className="btn-gold-flashy w-full min-h-[48px] px-6 py-3 rounded-xl font-bold text-sm disabled:opacity-45 transition-all cursor-pointer"
                >
                  Unlock Host Admin
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full min-h-[42px] px-4 py-2 rounded-xl border border-[#D4AF37]/35 text-xs font-medium text-[#FAF6EC]/75 hover:text-[#FAF6EC] cursor-pointer"
                >
                  Return to Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    );
  }

  // ================= UNLOCKED HOST ADMIN DASHBOARD =================
  return (
    <section className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 sm:py-6 lg:px-8 pb-16 overflow-x-clip">
      {/* Header & Action Controls */}
      <div className="no-print flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs tracking-[0.2em] text-[#D4AF37] font-semibold">
            Host Admin · Trent
          </p>
          <h1 className="font-display text-gold-3d text-3xl sm:text-4xl font-bold mt-0.5">
            Guest &amp; Suspect Roster
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#0D2B22] border border-[#D4AF37]/50 text-[#F4DC82] hover:border-[#F5B800] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <UiIcon name="userPlus" className="w-4 h-4" />
            <span>Add Guest</span>
          </button>

          <button
            type="button"
            onClick={() => void handleCopyRoster()}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#0D2B22] border border-[#D4AF37]/50 text-[#FAF6EC] hover:border-[#F5B800] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <UiIcon name="copy" className="w-4 h-4" />
            <span>Copy Roster</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="btn-gold-flashy min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <UiIcon name="download" className="w-4 h-4" />
            <span>Download CSV</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#0D2B22] border border-[#D4AF37]/50 text-[#FAF6EC] hover:border-[#F5B800] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <UiIcon name="printer" className="w-4 h-4" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onExportJson();
              setStatusMsg('Exported JSON backup file.');
            }}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#071611] border border-[#D4AF37]/45 text-[#F4DC82] hover:border-[#F5B800] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <UiIcon name="download" className="w-4 h-4" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#071611] border border-[#D4AF37]/45 text-[#F4DC82] hover:border-[#F5B800] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <UiIcon name="upload" className="w-4 h-4" />
            <span>Import JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />

          <button
            type="button"
            onClick={onLockAdmin}
            className="min-h-[42px] px-3 py-2 rounded-xl border border-[#D4AF37]/30 text-[#FAF6EC]/75 hover:text-[#FAF6EC] text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <UiIcon name="lock" className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="no-print grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <div className="rounded-2xl bg-[#0B221B]/95 border border-[#D4AF37]/35 p-4">
          <p className="text-xs text-[#FAF6EC]/65">Total RSVPs</p>
          <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#FAF6EC] mt-1">
            {stats.totalRsvps}
          </p>
        </div>
        <div className="rounded-2xl bg-[#0B221B]/95 border border-[#D4AF37]/35 p-4">
          <p className="text-xs text-[#FAF6EC]/65">Attending / Regrets</p>
          <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F5B800] mt-1">
            {stats.attendingYes}{' '}
            <span className="text-base text-[#FAF6EC]/45 font-normal">
              / {stats.attendingNo}
            </span>
          </p>
        </div>
        <div className="rounded-2xl bg-[#0B221B]/95 border border-[#D4AF37]/35 p-4">
          <p className="text-xs text-[#FAF6EC]/65">Prime Suspects Claimed</p>
          <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#FAF6EC] mt-1">
            {stats.suspectsClaimed}
            <span className="text-base text-[#FAF6EC]/45 font-normal">/15</span>
          </p>
        </div>
        <div className="rounded-2xl bg-[#0B221B]/95 border border-[#D4AF37]/35 p-4">
          <p className="text-xs text-[#FAF6EC]/65">Investigators Claimed</p>
          <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#FAF6EC] mt-1">
            {stats.investigatorsClaimed}
            <span className="text-base text-[#FAF6EC]/45 font-normal">/20</span>
          </p>
        </div>
      </div>

      {statusMsg && (
        <div className="no-print mb-5 rounded-xl bg-[#133B2F]/92 border border-[#F5B800]/65 px-4 py-3 text-xs sm:text-sm text-[#FFF5CC] flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2">
            <UiIcon name="check" className="w-4 h-4 text-[#F5B800]" />
            {statusMsg}
          </span>
          <button
            type="button"
            onClick={() => setStatusMsg(null)}
            aria-label="Dismiss message"
            className="p-1 text-[#FAF6EC]/70 hover:text-[#FAF6EC] cursor-pointer"
          >
            <UiIcon name="close" className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Optional Add Guest Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddGuest}
          className="no-print mb-6 rounded-2xl bg-[#0B221B] border border-[#D4AF37]/50 p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#F4DC82]">
              Add Guest Manually (Text / Offline RSVP)
            </h2>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="p-1 text-[#FAF6EC]/65 hover:text-[#FAF6EC] cursor-pointer"
              aria-label="Close add guest form"
            >
              <UiIcon name="close" className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Guest Full Name"
              className="min-h-[44px] px-3.5 rounded-xl bg-[#071611] border border-[#D4AF37]/35 text-sm text-[#FAF6EC] placeholder:text-[#FAF6EC]/35 focus:outline-none focus:border-[#F5B800]"
            />
            <input
              type="text"
              required
              minLength={3}
              maxLength={120}
              value={newContact}
              onChange={(e) => setNewContact(e.target.value)}
              placeholder="Phone or Email"
              className="min-h-[44px] px-3.5 rounded-xl bg-[#071611] border border-[#D4AF37]/35 text-sm text-[#FAF6EC] placeholder:text-[#FAF6EC]/35 focus:outline-none focus:border-[#F5B800]"
            />
            <select
              value={newAttending}
              onChange={(e) =>
                setNewAttending(e.target.value === 'no' ? 'no' : 'yes')
              }
              className="min-h-[44px] px-3.5 rounded-xl bg-[#071611] border border-[#D4AF37]/35 text-sm text-[#FAF6EC] focus:outline-none focus:border-[#F5B800]"
            >
              <option value="yes">Attending: Yes</option>
              <option value="no">Attending: No</option>
            </select>
            <input
              type="text"
              maxLength={300}
              value={newDietary}
              onChange={(e) => setNewDietary(e.target.value)}
              placeholder="Dietary Notes (optional)"
              className="min-h-[44px] px-3.5 rounded-xl bg-[#071611] border border-[#D4AF37]/35 text-sm text-[#FAF6EC] placeholder:text-[#FAF6EC]/35 focus:outline-none focus:border-[#F5B800]"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="btn-gold-flashy min-h-[44px] px-5 py-2 rounded-xl font-bold text-xs cursor-pointer"
            >
              Save Guest RSVP
            </button>
          </div>
        </form>
      )}

      {/* Segmented Tabs */}
      <div className="no-print grid grid-cols-2 sm:inline-flex items-center p-1 rounded-xl bg-[#071611] border border-[#D4AF37]/35 mb-5 w-full sm:w-auto gap-1">
        <button
          type="button"
          onClick={() => setActiveTab('rsvps')}
          className={`min-h-[40px] px-3 sm:px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'rsvps'
              ? 'bg-[#F5B800] text-[#070709]'
              : 'text-[#FAF6EC]/75 hover:text-[#FAF6EC]'
          }`}
        >
          Guest RSVPs ({allRsvps.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('roles')}
          className={`min-h-[40px] px-3 sm:px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'roles'
              ? 'bg-[#F5B800] text-[#070709]'
              : 'text-[#FAF6EC]/75 hover:text-[#FAF6EC]'
          }`}
        >
          All 35 Slots
        </button>
      </div>

      {/* TAB 1: Guest RSVPs & Reassignment */}
      {activeTab === 'rsvps' && (
        <div className="no-print rounded-3xl bg-[#0B221B]/95 border border-[#D4AF37]/40 overflow-hidden">
          {allRsvps.length === 0 ? (
            <div className="p-8 sm:p-10 text-center space-y-2">
              <p className="font-display text-xl text-[#F4DC82]">
                No RSVPs Recorded Yet
              </p>
              <p className="text-xs text-[#FAF6EC]/68">
                Submit an RSVP on the Invitation screen, add a guest manually, or
                import a JSON backup above.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile Stacked Cards (Zero Horizontal Scroll) */}
              <div className="md:hidden divide-y divide-[#D4AF37]/20">
                {allRsvps.map((guest) => (
                  <div key={guest.id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-[#FAF6EC] break-words">
                          {guest.fullName}
                          {(guest.guestCount ?? 1) > 1 && (
                            <span className="ml-1.5 text-xs text-[#F5B800] font-mono-tabular">
                              (×{guest.guestCount})
                            </span>
                          )}
                        </p>
                        {guest.plusOneName && (
                          <p className="text-[11px] text-[#FFF8C4]/80">
                            +1: {guest.plusOneName}
                          </p>
                        )}
                        <p className="text-xs text-[#FAF6EC]/65 break-all">
                          {guest.contact}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          guest.attending === 'yes'
                            ? 'text-[#F5B800]'
                            : 'text-[#FAF6EC]/50'
                        }`}
                      >
                        {guest.attending === 'yes' ? 'Attending' : 'Regrets'}
                      </span>
                    </div>

                    {guest.dietaryNotes && (
                      <p className="text-xs text-[#FAF6EC]/75">
                        <span className="text-[#D4AF37] font-medium">
                          Dietary:{' '}
                        </span>
                        {guest.dietaryNotes}
                      </p>
                    )}

                    <div>
                      <label className="block text-[11px] text-[#D4AF37] mb-1">
                        Assigned Character
                      </label>
                      <select
                        aria-label={`Assign character for ${guest.fullName}`}
                        value={guest.claimedCharacterId}
                        onChange={(e) => {
                          const nextCharId = e.target.value;
                          onReassignGuest(guest.id, nextCharId);
                          setStatusMsg(
                            nextCharId
                              ? `Assigned ${guest.fullName} to ${getCharacterById(nextCharId)?.title ?? nextCharId}.`
                              : `Unassigned character for ${guest.fullName}.`
                          );
                        }}
                        className="w-full min-h-[42px] px-3 py-1.5 rounded-lg bg-[#071611] border border-[#D4AF37]/40 text-xs text-[#FAF6EC] focus:outline-none focus:border-[#F5B800]"
                      >
                        <option value="">Unassigned</option>
                        <optgroup label="15 Prime Suspects">
                          {PRIME_SUSPECTS.map((char) => {
                            const holder = claimsMap[char.id];
                            const takenByOther =
                              holder && holder.claimedByRsvpId !== guest.id;
                            return (
                              <option key={char.id} value={char.id}>
                                {char.number}. {char.title}
                                {takenByOther
                                  ? ` (held by ${holder.claimedByName})`
                                  : ''}
                              </option>
                            );
                          })}
                        </optgroup>
                        <optgroup label="20 Faculty & Booster Investigators">
                          {INVESTIGATOR_SLOTS.map((char) => {
                            const holder = claimsMap[char.id];
                            const takenByOther =
                              holder && holder.claimedByRsvpId !== guest.id;
                            return (
                              <option key={char.id} value={char.id}>
                                {char.number}. {char.title}
                                {takenByOther
                                  ? ` (held by ${holder.claimedByName})`
                                  : ''}
                              </option>
                            );
                          })}
                        </optgroup>
                      </select>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                      {guest.claimedCharacterId && (
                        <button
                          type="button"
                          onClick={() => {
                            onUnlockCharacter(guest.claimedCharacterId);
                            setStatusMsg(
                              `Unlocked ${guest.claimedCharacterTitle}.`
                            );
                          }}
                          className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#D4AF37]/45 text-xs font-medium text-[#F4DC82] hover:border-[#F5B800] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <UiIcon name="unlock" className="w-3.5 h-3.5" />
                          <span>Unlock</span>
                        </button>
                      )}
                      {confirmDeleteId === guest.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteRsvp(guest.id);
                              setConfirmDeleteId(null);
                              setStatusMsg(`Removed ${guest.fullName}.`);
                            }}
                            className="min-h-[38px] px-2.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="min-h-[38px] px-2 rounded-lg text-xs text-[#FAF6EC]/70 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(guest.id)}
                          aria-label={`Remove ${guest.fullName}`}
                          className="min-h-[38px] px-3 rounded-lg text-xs text-[#FAF6EC]/65 hover:text-red-300 border border-[#D4AF37]/25 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <UiIcon name="trash" className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#D4AF37]/30 text-xs text-[#D4AF37]">
                      <th className="py-3.5 px-4 font-semibold">Guest</th>
                      <th className="py-3.5 px-4 font-semibold">Status</th>
                      <th className="py-3.5 px-4 font-semibold">Dietary Notes</th>
                      <th className="py-3.5 px-4 font-semibold">
                        Assigned Character
                      </th>
                      <th className="py-3.5 px-4 font-semibold text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D4AF37]/15 text-sm">
                    {allRsvps.map((guest) => (
                      <tr
                        key={guest.id}
                        className="hover:bg-[#FAF6EC]/[0.03] transition-colors"
                      >
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-[#FAF6EC]">
                            {guest.fullName}
                            {(guest.guestCount ?? 1) > 1 && (
                              <span className="ml-1.5 text-xs text-[#F5B800] font-mono-tabular">
                                (×{guest.guestCount})
                              </span>
                            )}
                          </p>
                          {guest.plusOneName && (
                            <p className="text-[11px] text-[#FFF8C4]/80">
                              +1: {guest.plusOneName}
                            </p>
                          )}
                          <p className="text-xs text-[#FAF6EC]/60">
                            {guest.contact}
                          </p>
                        </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-xs font-semibold">
                        <span
                          className={
                            guest.attending === 'yes'
                              ? 'text-[#F5B800]'
                              : 'text-[#FAF6EC]/50'
                          }
                        >
                          {guest.attending === 'yes' ? 'Attending' : 'Regrets'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#FAF6EC]/78 max-w-[200px]">
                        {guest.dietaryNotes || 'None'}
                      </td>
                      <td className="py-3.5 px-4 min-w-[230px]">
                        <select
                          aria-label={`Assign character for ${guest.fullName}`}
                          value={guest.claimedCharacterId}
                          onChange={(e) => {
                            const nextCharId = e.target.value;
                            onReassignGuest(guest.id, nextCharId);
                            setStatusMsg(
                              nextCharId
                                ? `Assigned ${guest.fullName} to ${getCharacterById(nextCharId)?.title ?? nextCharId}.`
                                : `Unassigned character for ${guest.fullName}.`
                            );
                          }}
                          className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-[#071611] border border-[#D4AF37]/40 text-xs text-[#FAF6EC] focus:outline-none focus:border-[#F5B800]"
                        >
                          <option value="">Unassigned</option>
                          <optgroup label="15 Prime Suspects">
                            {PRIME_SUSPECTS.map((char) => {
                              const holder = claimsMap[char.id];
                              const takenByOther =
                                holder && holder.claimedByRsvpId !== guest.id;
                              return (
                                <option key={char.id} value={char.id}>
                                  {char.number}. {char.title}
                                  {takenByOther
                                    ? ` (held by ${holder.claimedByName})`
                                    : ''}
                                </option>
                              );
                            })}
                          </optgroup>
                          <optgroup label="20 Faculty & Booster Investigators">
                            {INVESTIGATOR_SLOTS.map((char) => {
                              const holder = claimsMap[char.id];
                              const takenByOther =
                                holder && holder.claimedByRsvpId !== guest.id;
                              return (
                                <option key={char.id} value={char.id}>
                                  {char.number}. {char.title}
                                  {takenByOther
                                    ? ` (held by ${holder.claimedByName})`
                                    : ''}
                                </option>
                              );
                            })}
                          </optgroup>
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {guest.claimedCharacterId && (
                            <button
                              type="button"
                              onClick={() => {
                                onUnlockCharacter(guest.claimedCharacterId);
                                setStatusMsg(
                                  `Unlocked ${guest.claimedCharacterTitle}.`
                                );
                              }}
                              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#D4AF37]/45 text-xs font-medium text-[#F4DC82] hover:border-[#F5B800] inline-flex items-center gap-1 cursor-pointer"
                            >
                              <UiIcon name="unlock" className="w-3.5 h-3.5" />
                              <span>Unlock</span>
                            </button>
                          )}

                          {confirmDeleteId === guest.id ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteRsvp(guest.id);
                                  setConfirmDeleteId(null);
                                  setStatusMsg(`Removed ${guest.fullName}.`);
                                }}
                                className="min-h-[38px] px-2.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-[38px] px-2 rounded-lg text-xs text-[#FAF6EC]/70 cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(guest.id)}
                              aria-label={`Remove ${guest.fullName}`}
                              className="min-h-[38px] min-w-[38px] rounded-lg text-[#FAF6EC]/50 hover:text-red-300 hover:bg-red-950/30 inline-flex items-center justify-center cursor-pointer"
                            >
                              <UiIcon name="trash" className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 2: All 35 Character Slots Board */}
      {activeTab === 'roles' && (
        <div className="no-print grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {ALL_CHARACTERS.map((char) => {
            const claim = claimsMap[char.id];
            return (
              <div
                key={char.id}
                className="rounded-2xl bg-[#0B221B]/95 border border-[#D4AF37]/35 p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-mono-tabular text-xs text-[#D4AF37]">
                    No. {char.number} ·{' '}
                    {char.pool === 'suspect' ? 'Suspect' : 'Investigator'}
                  </p>
                  <p className="font-display text-base font-bold text-[#FAF6EC] truncate mt-0.5">
                    {char.title}
                  </p>
                  <p className="text-xs text-[#FAF6EC]/70 mt-0.5 truncate">
                    {claim ? `Claimed by ${claim.claimedByName}` : 'Open'}
                  </p>
                </div>

                {claim && (
                  <button
                    type="button"
                    onClick={() => {
                      onUnlockCharacter(char.id);
                      setStatusMsg(`Unlocked ${char.title}.`);
                    }}
                    className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#D4AF37]/55 text-xs font-semibold text-[#F5B800] hover:bg-[#F5B800] hover:text-[#070709] transition-colors shrink-0 cursor-pointer"
                  >
                    Unlock
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* PRINTABLE ROSTER SHEET */}
      <div className="hidden print-only text-black p-4">
        <h1 className="font-display text-2xl font-bold">
          {EVENT_DETAILS.title} — Final Guest &amp; Character Roster
        </h1>
        <p className="text-sm mt-1">
          {EVENT_DETAILS.dateLine} at {EVENT_DETAILS.timeLine} ·{' '}
          {EVENT_DETAILS.venueName}, {EVENT_DETAILS.venueAddress}
        </p>
        <table className="w-full mt-6 border-collapse text-xs">
          <thead>
            <tr className="border-b-2 border-black text-left">
              <th className="py-2 pr-3">Guest Name</th>
              <th className="py-2 pr-3">Status</th>
              <th className="py-2 pr-3">Role No.</th>
              <th className="py-2 pr-3">Assigned Character</th>
              <th className="py-2 pr-3">Dietary Notes</th>
              <th className="py-2">Contact</th>
            </tr>
          </thead>
          <tbody>
            {allRsvps.map((r) => {
              const char = r.claimedCharacterId
                ? getCharacterById(r.claimedCharacterId)
                : undefined;
              return (
                <tr key={r.id} className="border-b border-neutral-300">
                  <td className="py-2 pr-3 font-semibold">{r.fullName}</td>
                  <td className="py-2 pr-3">
                    {r.attending === 'yes' ? 'Attending' : 'Regrets'}
                  </td>
                  <td className="py-2 pr-3 font-mono-tabular">
                    {char ? char.number : '—'}
                  </td>
                  <td className="py-2 pr-3 font-medium">
                    {char ? char.title : 'Unassigned'}
                  </td>
                  <td className="py-2 pr-3">{r.dietaryNotes || 'None'}</td>
                  <td className="py-2">{r.contact}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
