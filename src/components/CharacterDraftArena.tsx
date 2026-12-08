import { useEffect, useMemo, useRef, useState } from 'react';
import {
  getCharacterById,
  INVESTIGATOR_SLOTS,
  PRIME_SUSPECTS,
  type CharacterPool,
  type CharacterRole,
} from '../data/characters';
import type {
  CharacterClaimRecord,
  RsvpRecord,
} from '../hooks/useLocalMysteryStore';
import {
  DiamondGoldDivider,
  FiligreeCorners,
  GlossyGoldenApple,
  GoldStarburst,
  SuspectEmblem,
  UiIcon,
} from './CrestAndFiligree';

interface CharacterDraftArenaProps {
  activeGuest: RsvpRecord;
  claimsMap: Record<string, CharacterClaimRecord>;
  onClaimCharacter: (character: CharacterRole) => {
    ok: boolean;
    message: string;
  };
  onReleaseMyCharacter: () => void;
  onEditRsvp: () => void;
  onSwitchGuest: () => void;
}

export function CharacterDraftArena({
  activeGuest,
  claimsMap,
  onClaimCharacter,
  onReleaseMyCharacter,
  onEditRsvp,
  onSwitchGuest,
}: CharacterDraftArenaProps) {
  const [pool, setPool] = useState<CharacterPool>('suspect');
  const [activeIndex, setActiveIndex] = useState(0);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [draggingCharId, setDraggingCharId] = useState<string | null>(null);
  const [isOverDropZone, setIsOverDropZone] = useState(false);
  const [justStampedId, setJustStampedId] = useState<string | null>(null);
  const [swipeOffsetX, setSwipeOffsetX] = useState(0);
  const [feedback, setFeedback] = useState<{
    tone: 'success' | 'warn';
    text: string;
  } | null>(null);

  // Touch drag ghost state for smooth mobile drag-down-to-claim
  const [touchGhost, setTouchGhost] = useState<{
    char: CharacterRole;
    x: number;
    y: number;
  } | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dropZoneRef = useRef<HTMLDivElement | null>(null);
  const touchOriginRef = useRef<{
    x: number;
    y: number;
    char: CharacterRole;
    mode: 'idle' | 'swipeX' | 'dragDown';
  } | null>(null);
  const suppressNextClickRef = useRef(false);

  const deck = useMemo(
    () => (pool === 'suspect' ? PRIME_SUSPECTS : INVESTIGATOR_SLOTS),
    [pool]
  );

  const safeIndex = Math.max(0, Math.min(deck.length - 1, activeIndex));
  const activeCard = deck[safeIndex] ?? deck[0];

  const suspectOpenCount = useMemo(
    () => PRIME_SUSPECTS.filter((c) => !claimsMap[c.id]).length,
    [claimsMap]
  );
  const investigatorOpenCount = useMemo(
    () => INVESTIGATOR_SLOTS.filter((c) => !claimsMap[c.id]).length,
    [claimsMap]
  );

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 4000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const goToIndex = (nextIdx: number, scrollToStage = false) => {
    const clamped = Math.max(0, Math.min(deck.length - 1, nextIdx));
    setActiveIndex(clamped);
    setSwipeOffsetX(0);
    if (scrollToStage && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handlePoolSwitch = (nextPool: CharacterPool) => {
    setPool(nextPool);
    setActiveIndex(0);
    setSwipeOffsetX(0);
  };

  const toggleFlip = (charId: string) => {
    setFlippedIds((prev) => ({ ...prev, [charId]: !prev[charId] }));
  };

  const performClaim = (character: CharacterRole) => {
    const result = onClaimCharacter(character);
    setFeedback({
      tone: result.ok ? 'success' : 'warn',
      text: result.message,
    });
    if (result.ok) {
      setJustStampedId(character.id);
      setFlippedIds((prev) => ({ ...prev, [character.id]: false }));
      window.setTimeout(() => setJustStampedId(null), 1100);
    }
  };

  const handleClaimNextInvestigator = () => {
    const openSlot = INVESTIGATOR_SLOTS.find((s) => !claimsMap[s.id]);
    if (!openSlot) {
      setFeedback({
        tone: 'warn',
        text: 'All 20 Faculty & Booster Investigator slots are claimed.',
      });
      return;
    }
    if (pool !== 'detective') {
      setPool('detective');
    }
    const idx = INVESTIGATOR_SLOTS.findIndex((s) => s.id === openSlot.id);
    if (idx >= 0) {
      setActiveIndex(idx);
    }
    performClaim(openSlot);
  };

  // HTML5 Desktop Drag-and-Drop handlers
  const handleCardDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    char: CharacterRole
  ) => {
    e.dataTransfer.setData('text/plain', char.id);
    e.dataTransfer.effectAllowed = 'move';
    setDraggingCharId(char.id);
  };

  const handleCardDragEnd = () => {
    setDraggingCharId(null);
    setIsOverDropZone(false);
  };

  const handleDropZoneDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (!isOverDropZone) setIsOverDropZone(true);
  };

  const handleDropZoneDragLeave = () => {
    setIsOverDropZone(false);
  };

  const handleDropZoneDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOverDropZone(false);
    const charId = e.dataTransfer.getData('text/plain') || draggingCharId;
    setDraggingCharId(null);
    if (!charId) return;
    const found = getCharacterById(charId);
    if (found) {
      performClaim(found);
    }
  };

  // Mobile Touch: Swipe Left/Right to switch cards OR Drag Down to Claim
  const isPointInDropZone = (clientX: number, clientY: number): boolean => {
    const rect = dropZoneRef.current?.getBoundingClientRect();
    if (!rect) return false;
    return (
      clientX >= rect.left - 24 &&
      clientX <= rect.right + 24 &&
      clientY >= rect.top - 36 &&
      clientY <= rect.bottom + 36
    );
  };

  const handleCardTouchStart = (
    e: React.TouchEvent<HTMLDivElement>,
    char: CharacterRole
  ) => {
    const t = e.touches[0];
    if (!t) return;
    touchOriginRef.current = {
      x: t.clientX,
      y: t.clientY,
      char,
      mode: 'idle',
    };
    setSwipeOffsetX(0);
  };

  const handleCardTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const origin = touchOriginRef.current;
    const t = e.touches[0];
    if (!origin || !t) return;
    const dx = t.clientX - origin.x;
    const dy = t.clientY - origin.y;

    if (origin.mode === 'idle') {
      if (Math.abs(dx) > 18 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        origin.mode = 'swipeX';
      } else if (dy > 28 && dy > Math.abs(dx) * 1.35) {
        origin.mode = 'dragDown';
        setDraggingCharId(origin.char.id);
      }
    }

    if (origin.mode === 'swipeX') {
      // Soft clamped visual feedback inside viewport
      const clampedDx = Math.max(-72, Math.min(72, dx * 0.45));
      setSwipeOffsetX(clampedDx);
    } else if (origin.mode === 'dragDown') {
      setTouchGhost({ char: origin.char, x: t.clientX, y: t.clientY });
      setIsOverDropZone(isPointInDropZone(t.clientX, t.clientY));
    }
  };

  const handleCardTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const origin = touchOriginRef.current;
    touchOriginRef.current = null;
    if (!origin) return;

    const t = e.changedTouches[0];

    if (origin.mode === 'swipeX' && t) {
      const dx = t.clientX - origin.x;
      suppressNextClickRef.current = true;
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 220);

      if (dx <= -44 && safeIndex < deck.length - 1) {
        goToIndex(safeIndex + 1);
      } else if (dx >= 44 && safeIndex > 0) {
        goToIndex(safeIndex - 1);
      } else {
        setSwipeOffsetX(0);
      }
      return;
    }

    if (origin.mode === 'dragDown') {
      suppressNextClickRef.current = true;
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 220);
      const dropped = t ? isPointInDropZone(t.clientX, t.clientY) : false;
      setTouchGhost(null);
      setDraggingCharId(null);
      setIsOverDropZone(false);
      if (dropped) {
        performClaim(origin.char);
      }
    }
  };

  const activeClaim = activeCard ? claimsMap[activeCard.id] : undefined;
  const activeIsMine = Boolean(
    activeClaim && activeClaim.claimedByRsvpId === activeGuest.id
  );
  const activeIsTaken = Boolean(
    activeClaim && activeClaim.claimedByRsvpId !== activeGuest.id
  );
  const activeIsFlipped = Boolean(flippedIds[activeCard.id]);
  const isBeingDragged = draggingCharId === activeCard.id;

  return (
    <section className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 lg:px-8 pb-12 overflow-x-clip">
      {/* Guest Pass & Pool Selector Header */}
      <div className="rounded-3xl bg-[#0B221B]/95 frame-gold-double p-4 sm:p-6 mb-5 overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs tracking-[0.18em] text-[#D4AF37] font-semibold">
              Character Draft Hub · Checked in as {activeGuest.fullName}
            </p>
            <h1 className="font-display text-gold-3d text-2xl sm:text-3xl font-bold mt-0.5 leading-tight">
              Choose Your Mystery Character
            </h1>
            <p className="text-xs sm:text-sm text-[#FAF6EC]/80 mt-1 leading-relaxed">
              Swipe left or right through the deck, tap the card to flip for
              outfit tips &amp; bio, and drag it into the gold drop box below—or
              tap{' '}
              <span className="text-[#F5B800] font-semibold">
                Claim This Role
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeGuest.claimedCharacterTitle ? (
              <div className="flex items-center gap-2.5 rounded-xl bg-[#071611] border border-[#F5B800]/65 px-3 py-2 max-w-full">
                <div className="min-w-0">
                  <p className="text-[11px] text-[#D4AF37]">Your Sealed Role</p>
                  <p className="text-xs sm:text-sm font-bold text-[#F5B800] truncate max-w-[180px] sm:max-w-[220px]">
                    {activeGuest.claimedCharacterTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onReleaseMyCharacter();
                    setFeedback({
                      tone: 'success',
                      text: 'Role released back into the open deck.',
                    });
                  }}
                  className="min-h-[36px] px-2.5 py-1 rounded-lg border border-[#D4AF37]/45 text-xs font-semibold text-[#FAF6EC]/85 hover:text-[#F5B800] hover:border-[#F5B800] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Release
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleClaimNextInvestigator}
                disabled={investigatorOpenCount === 0}
                className="min-h-[40px] px-3 py-2 rounded-xl bg-[#133B2F] border border-[#D4AF37]/55 text-xs font-semibold text-[#F4DC82] hover:border-[#F5B800] disabled:opacity-45 transition-colors cursor-pointer whitespace-nowrap"
              >
                Quick Investigator Seat
              </button>
            )}

            <button
              type="button"
              onClick={onEditRsvp}
              className="min-h-[40px] px-3 py-2 rounded-xl border border-[#D4AF37]/40 text-xs font-medium text-[#FAF6EC]/85 hover:text-[#F5B800] hover:border-[#F5B800] transition-colors cursor-pointer whitespace-nowrap"
            >
              Edit RSVP
            </button>
            <button
              type="button"
              onClick={onSwitchGuest}
              className="min-h-[40px] px-3 py-2 rounded-xl border border-[#D4AF37]/30 text-xs font-medium text-[#FAF6EC]/70 hover:text-[#FAF6EC] transition-colors cursor-pointer whitespace-nowrap"
            >
              Next Guest
            </button>
          </div>
        </div>

        {/* Pool Switcher & Deck Counter */}
        <div className="mt-4 pt-4 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="grid grid-cols-2 sm:inline-flex items-center p-1 rounded-xl bg-[#071611] border border-[#D4AF37]/38 w-full sm:w-auto gap-1">
            <button
              type="button"
              onClick={() => handlePoolSwitch('suspect')}
              className={`min-h-[40px] px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer text-center ${
                pool === 'suspect'
                  ? 'bg-[#F5B800] text-[#070709] shadow-sm'
                  : 'text-[#FAF6EC]/78 hover:text-[#FAF6EC]'
              }`}
            >
              Suspects ({suspectOpenCount}/15)
            </button>
            <button
              type="button"
              onClick={() => handlePoolSwitch('detective')}
              className={`min-h-[40px] px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer text-center ${
                pool === 'detective'
                  ? 'bg-[#F5B800] text-[#070709] shadow-sm'
                  : 'text-[#FAF6EC]/78 hover:text-[#FAF6EC]'
              }`}
            >
              Investigators ({investigatorOpenCount}/20)
            </button>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            <button
              type="button"
              onClick={() => goToIndex(safeIndex - 1)}
              disabled={safeIndex <= 0}
              aria-label="Previous character card"
              className="min-h-[40px] px-3 rounded-xl bg-[#071611] border border-[#D4AF37]/40 text-[#FAF6EC] hover:border-[#F5B800] hover:text-[#F5B800] disabled:opacity-35 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
            >
              <UiIcon name="chevronLeft" className="w-4 h-4" />
              <span>Prev</span>
            </button>
            <span className="font-mono-tabular text-xs text-[#F4DC82] px-2">
              {safeIndex + 1} / {deck.length}
            </span>
            <button
              type="button"
              onClick={() => goToIndex(safeIndex + 1)}
              disabled={safeIndex >= deck.length - 1}
              aria-label="Next character card"
              className="min-h-[40px] px-3 rounded-xl bg-[#071611] border border-[#D4AF37]/40 text-[#FAF6EC] hover:border-[#F5B800] hover:text-[#F5B800] disabled:opacity-35 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
            >
              <span>Next</span>
              <UiIcon name="chevronRight" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Live Toast Feedback */}
      {feedback && (
        <div
          role="status"
          className={`mb-5 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center justify-between gap-3 border ${
            feedback.tone === 'success'
              ? 'bg-[#133B2F]/92 border-[#F5B800]/75 text-[#FFF5CC]'
              : 'bg-[#2B1F0B]/95 border-[#F5B800]/65 text-[#FDE68A]'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <UiIcon
              name={feedback.tone === 'success' ? 'check' : 'lock'}
              className="w-4 h-4 text-[#F5B800] shrink-0"
            />
            <span className="break-words">{feedback.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss notification"
            className="p-1 text-[#FAF6EC]/70 hover:text-[#FAF6EC] cursor-pointer shrink-0"
          >
            <UiIcon name="close" className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ================= CENTERED SWIPEABLE & DRAGGABLE CHARACTER STAGE ================= */}
      <div
        ref={stageRef}
        className="w-full flex items-center justify-center gap-4 sm:gap-6 py-1"
      >
        {/* Desktop Left Navigation Arrow */}
        <button
          type="button"
          onClick={() => goToIndex(safeIndex - 1)}
          disabled={safeIndex <= 0}
          aria-label="Previous card"
          className="hidden md:inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0B221B]/95 border border-[#D4AF37]/50 text-[#F4DC82] hover:border-[#F5B800] hover:text-[#F5B800] disabled:opacity-30 transition-all shrink-0 cursor-pointer shadow-lg"
        >
          <UiIcon name="chevronLeft" className="w-6 h-6" />
        </button>

        {/* Active Card Column — Strictly Fits Inside Viewport With Zero Clipping */}
        <div
          key={activeCard.id}
          draggable={!activeIsTaken}
          onDragStart={(e) => handleCardDragStart(e, activeCard)}
          onDragEnd={handleCardDragEnd}
          onTouchStart={(e) => handleCardTouchStart(e, activeCard)}
          onTouchMove={handleCardTouchMove}
          onTouchEnd={handleCardTouchEnd}
          style={
            swipeOffsetX !== 0
              ? { transform: `translateX(${swipeOffsetX}px)` }
              : undefined
          }
          className={`w-full max-w-[400px] flex flex-col transition-all duration-200 ${
            isBeingDragged ? 'opacity-60 scale-[0.98]' : ''
          }`}
        >
          {/* Auto-Sizing 3D Flip Card Container */}
          <div
            onClick={() => {
              if (suppressNextClickRef.current) return;
              toggleFlip(activeCard.id);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip(activeCard.id);
              } else if (e.key === 'ArrowRight') {
                goToIndex(safeIndex + 1);
              } else if (e.key === 'ArrowLeft') {
                goToIndex(safeIndex - 1);
              }
            }}
            aria-label={`${activeCard.title} card. Click to flip for outfit tips and bio.`}
            className="flip-scene w-full cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800] rounded-3xl"
          >
            <div
              className={`flip-card-inner ${activeIsFlipped ? 'is-flipped' : ''}`}
            >
              {/* ===== FRONT FACE ===== */}
              <div className="flip-face flip-face-front rounded-3xl bg-gradient-to-b from-[#11372B] via-[#0D2B22] to-[#081A14] frame-gold-card p-3 sm:p-3.5 flex flex-col overflow-hidden">
                <FiligreeCorners size={20} inset="inset-2" />

                {/* Top Emerald Header Strip */}
                <div className="relative z-10 flex items-center justify-between gap-2 px-2 pt-0.5 pb-2 text-xs">
                  <span className="font-mono-tabular text-[#F4DC82] font-semibold tracking-wider shrink-0">
                    No. {activeCard.number}
                  </span>
                  <span className="text-[#FAF6EC]/80 truncate text-right">
                    {activeCard.department}
                  </span>
                </div>

                {/* Warm Ivory Cream Interior Panel */}
                <div className="relative z-10 flex-1 rounded-2xl ivory-flyer-band text-[#141917] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
                  <FiligreeCorners size={15} inset="inset-1.5" color="#9E781E" />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1.5 left-1/2 -translate-x-1/2 z-10"
                  >
                    <GlossyGoldenApple size={28} showSparkles={false} />
                  </div>

                  {/* Embossed Metallic Gold CLAIMED BY Stamp */}
                  {activeClaim && (
                    <div
                      className={`pointer-events-none absolute inset-x-3 top-[42%] -translate-y-1/2 z-30 flex justify-center ${
                        justStampedId === activeCard.id
                          ? 'animate-stamp-pop'
                          : '-rotate-[8deg]'
                      }`}
                    >
                      <div className="stamp-claimed-gold rounded-xl px-4 py-2.5 text-center max-w-full">
                        <p className="font-mono-tabular text-[10px] tracking-[0.2em] font-bold uppercase opacity-80">
                          {activeIsMine ? 'Your Sealed Role' : 'Role Locked'}
                        </p>
                        <p className="font-display text-sm sm:text-base font-extrabold leading-tight break-words">
                          CLAIMED BY {activeClaim.claimedByName.toUpperCase()}
                        </p>
                      </div>
                    </div>
                  )}

                  <div
                    className={`pt-4 ${activeIsTaken ? 'opacity-60' : 'opacity-100'}`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-[#164536] via-[#0D2B22] to-[#071611] text-[#FFE885] border-2 border-[#F5D36A] flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(245,198,56,0.42),0_4px_10px_rgba(0,0,0,0.45)]">
                        <SuspectEmblem
                          emblem={activeCard.emblem}
                          className="w-5 h-5 drop-shadow-[0_0_6px_rgba(255,216,84,0.7)]"
                        />
                        <GoldStarburst
                          size={16}
                          className="absolute -top-2 -right-2"
                          delay="0.2s"
                        />
                      </div>
                      <span className="text-xs font-semibold text-[#7A5B10] text-right">
                        {activeIsMine
                          ? 'Your Role'
                          : activeIsTaken
                            ? 'Locked'
                            : 'Open · Drag or Tap'}
                      </span>
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-bold text-ink-gold-halo leading-[1.16] text-balance">
                      {activeCard.title}
                    </h2>
                    <p className="font-display italic text-sm sm:text-base text-[#8C6411] font-semibold mt-1">
                      {activeCard.epithet}
                    </p>

                    <DiamondGoldDivider className="my-3 max-w-[160px]" />

                    <p className="text-xs sm:text-[13.5px] text-[#1F2925] leading-relaxed">
                      {activeCard.publicBio}
                    </p>
                  </div>

                  <div className="pt-3 mt-4 border-t border-[#D4AF37]/40 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-xs">
                      <span className="text-[#6B5A33] font-medium shrink-0">
                        Yellow Accent
                      </span>
                      <span className="font-semibold text-[#0D2B22] text-right">
                        {activeCard.accentPiece}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#0D2B22] font-medium pt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <UiIcon
                          name="flip"
                          className="w-3.5 h-3.5 text-[#9E781E] shrink-0"
                        />
                        <span>Tap card to flip for outfit guide</span>
                      </span>
                      <span className="font-mono-tabular text-[#6B5A33] shrink-0">
                        {safeIndex + 1}/{deck.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ===== BACK FACE (OUTFIT GUIDE & PUBLIC BIO) ===== */}
              <div className="flip-face flip-face-back rounded-3xl bg-gradient-to-b from-[#11372B] via-[#0D2B22] to-[#081A14] frame-gold-card p-3 sm:p-3.5 flex flex-col overflow-hidden">
                <FiligreeCorners size={20} inset="inset-2" />

                <div className="relative z-10 flex items-center justify-between gap-2 px-2 pt-0.5 pb-2 text-xs">
                  <span className="font-display italic text-[#F4DC82] font-semibold">
                    Outfit Guide &amp; Dossier
                  </span>
                  <span className="font-mono-tabular text-[#FAF6EC]/80 shrink-0">
                    No. {activeCard.number}
                  </span>
                </div>

                <div className="relative z-10 flex-1 rounded-2xl ivory-flyer-band text-[#141917] p-4 sm:p-5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0D2B22] leading-tight">
                        {activeCard.title}
                      </h3>
                      <p className="text-xs text-[#6B5A33] italic mt-1 leading-snug">
                        &ldquo;{activeCard.supperClubRumor}&rdquo;
                      </p>
                    </div>

                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-bold text-[#0D2B22] mb-1.5">
                        <UiIcon
                          name="shirt"
                          className="w-3.5 h-3.5 text-[#9E781E] shrink-0"
                        />
                        <span>Ida Claire Outfit Tips</span>
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#1F2925] leading-snug">
                        {activeCard.outfitTips.map((tip) => (
                          <li key={tip} className="flex items-start gap-1.5">
                            <span
                              aria-hidden="true"
                              className="text-[#9E781E] font-bold shrink-0"
                            >
                              •
                            </span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-[#0D2B22] text-[#FAF6EC] p-3 border border-[#D4AF37]/65">
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-[#F5B800]">
                        <UiIcon name="lock" className="w-3.5 h-3.5 shrink-0" />
                        <span>Secret Motive Hidden Until Party Night</span>
                      </p>
                      <p className="text-[11px] text-[#FAF6EC]/82 mt-1 leading-relaxed">
                        Your confidential motive &amp; clue envelope stay sealed
                        until 6:30 PM at Ida Claire.
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#D4AF37]/35 flex flex-wrap items-center justify-between gap-2 text-xs text-[#0D2B22] font-medium">
                    <span className="inline-flex items-center gap-1">
                      <UiIcon
                        name="flip"
                        className="w-3.5 h-3.5 text-[#9E781E] shrink-0"
                      />
                      <span>Tap to flip front</span>
                    </span>
                    <span className="text-[#7A5B10] truncate max-w-[170px]">
                      {activeClaim
                        ? `Claimed by ${activeClaim.claimedByName}`
                        : 'Open'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Per-Card Quick Action Strip */}
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleFlip(activeCard.id)}
              className="min-h-[44px] px-3.5 rounded-xl bg-[#0B221B] border border-[#D4AF37]/45 text-[#F4DC82] hover:border-[#F5B800] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <UiIcon name="flip" className="w-3.5 h-3.5" />
              <span>{activeIsFlipped ? 'Show Front' : 'Outfit Guide'}</span>
            </button>

            {activeIsMine ? (
              <button
                type="button"
                onClick={() => {
                  onReleaseMyCharacter();
                  setFeedback({
                    tone: 'success',
                    text: `Released ${activeCard.title}.`,
                  });
                }}
                className="flex-1 min-w-0 min-h-[44px] px-3.5 rounded-xl border border-[#F5B800] bg-[#133B2F] text-[#F5B800] hover:bg-[#194c3d] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <UiIcon name="unlock" className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Your Role (Release)</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={activeIsTaken}
                onClick={() => performClaim(activeCard)}
                className={`flex-1 min-w-0 min-h-[44px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                  activeIsTaken
                    ? 'bg-[#193028] text-[#FAF6EC]/45 cursor-not-allowed'
                    : 'btn-gold-flashy cursor-pointer active:scale-[0.98]'
                }`}
              >
                <span className="truncate">
                  {activeIsTaken
                    ? `Claimed by ${activeClaim?.claimedByName}`
                    : 'Claim This Role'}
                </span>
              </button>
            )}
          </div>

          {/* Mobile Swipe Hint */}
          <p className="mt-2.5 text-center text-[11px] text-[#FAF6EC]/55 sm:hidden">
            Swipe card left or right to browse · Drag down to claim
          </p>
        </div>

        {/* Desktop Right Navigation Arrow */}
        <button
          type="button"
          onClick={() => goToIndex(safeIndex + 1)}
          disabled={safeIndex >= deck.length - 1}
          aria-label="Next card"
          className="hidden md:inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0B221B]/95 border border-[#D4AF37]/50 text-[#F4DC82] hover:border-[#F5B800] hover:text-[#F5B800] disabled:opacity-30 transition-all shrink-0 cursor-pointer shadow-lg"
        >
          <UiIcon name="chevronRight" className="w-6 h-6" />
        </button>
      </div>

      {/* ================= GLOWING "DROP HERE TO CLAIM ROLE" TARGET BOX ================= */}
      <div
        ref={dropZoneRef}
        onDragOver={handleDropZoneDragOver}
        onDragLeave={handleDropZoneDragLeave}
        onDrop={handleDropZoneDrop}
        className={`relative mt-5 rounded-2xl border-2 border-dashed p-4 sm:p-6 transition-all ${
          isOverDropZone
            ? 'border-[#FFF0A6] bg-[#F5B800]/24 shadow-[0_0_44px_rgba(255,210,64,0.62)]'
            : draggingCharId
              ? 'border-[#FFE47A] bg-[#133B2F]/92 shadow-[0_0_34px_rgba(255,204,54,0.42)]'
              : 'border-[#F5D36A]/75 bg-[#0D2B22]/92 shadow-[0_0_26px_rgba(245,198,56,0.22)]'
        }`}
      >
        <GoldStarburst
          size={22}
          className="absolute -top-2.5 left-5 z-10"
          delay="0.2s"
        />
        <GoldStarburst
          size={22}
          className="absolute -bottom-2.5 right-5 z-10"
          delay="1.4s"
        />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFE88A]/30 to-[#F5B800]/15 border border-[#FFE47A]/80 text-[#FFE885] flex items-center justify-center shrink-0 shadow-[0_0_14px_rgba(245,198,56,0.4)]">
              <UiIcon name="arrowDown" className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-bold text-gold-foil">
                {isOverDropZone
                  ? 'Release Now to Lock Your Role!'
                  : 'Drop Here to Claim Role'}
              </p>
              <p className="text-xs sm:text-sm text-[#FAF6EC]/82 mt-0.5 leading-snug">
                Drag the character card into this glowing gold slot—or tap the
                button to claim{' '}
                <span className="font-semibold text-[#FFF2B2]">
                  {activeCard.title}
                </span>
                .
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={activeIsTaken}
            onClick={() => {
              if (activeIsMine) {
                onReleaseMyCharacter();
                setFeedback({
                  tone: 'success',
                  text: `Released ${activeCard.title}.`,
                });
              } else {
                performClaim(activeCard);
              }
            }}
            className={`w-full sm:w-auto min-h-[46px] px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm max-w-full shrink-0 transition-all ${
              activeIsMine
                ? 'border border-[#F5B800] bg-[#071611] text-[#F5B800] hover:bg-[#133B2F] cursor-pointer'
                : activeIsTaken
                  ? 'bg-[#172B24] text-[#FAF6EC]/45 cursor-not-allowed'
                  : 'btn-gold-flashy cursor-pointer active:scale-[0.98]'
            }`}
          >
            <span className="block truncate">
              {activeIsMine
                ? 'Release Current Role'
                : activeIsTaken
                  ? `Claimed by ${activeClaim?.claimedByName}`
                  : `Claim ${activeCard.number}. ${activeCard.title.split(' ')[0]}`}
            </span>
          </button>
        </div>
      </div>

      {/* Quick-Jump Numbered Roster Strip */}
      <div className="mt-6 rounded-3xl bg-[#0B221B]/95 border border-[#D4AF37]/35 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#FAF6EC]">
            {pool === 'suspect'
              ? 'All 15 Prime Suspects — Live Status'
              : 'All 20 Investigator Slots — Live Status'}
          </h2>
          <span className="font-mono-tabular text-xs text-[#F4DC82]">
            {pool === 'suspect'
              ? `${suspectOpenCount} of 15 open`
              : `${investigatorOpenCount} of 20 open`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {deck.map((char, idx) => {
            const claim = claimsMap[char.id];
            const mine = claim?.claimedByRsvpId === activeGuest.id;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => goToIndex(idx, true)}
                className={`min-h-[48px] px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer min-w-0 ${
                  idx === safeIndex
                    ? 'bg-[#143D30] border-[#F5B800]/75 text-[#FAF6EC]'
                    : 'bg-[#071611]/70 border-[#D4AF37]/20 text-[#FAF6EC]/85 hover:border-[#D4AF37]/50'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="font-mono-tabular text-xs text-[#D4AF37] shrink-0">
                    {char.number}
                  </span>
                  <span className="text-xs font-semibold truncate">
                    {char.title}
                  </span>
                </span>
                <span
                  className={`text-[11px] font-semibold shrink-0 max-w-[110px] truncate ${
                    mine
                      ? 'text-[#F5B800]'
                      : claim
                        ? 'text-[#D4AF37]/80'
                        : 'text-[#FAF6EC]/50'
                  }`}
                >
                  {mine ? 'You' : claim ? claim.claimedByName : 'Open'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating Touch-Drag Ghost Indicator on Mobile */}
      {touchGhost && (
        <div
          aria-hidden="true"
          className="fixed z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-xl bg-[#0D2B22] border-2 border-[#F5B800] px-4 py-2.5 shadow-2xl max-w-[80vw]"
          style={{ left: touchGhost.x, top: touchGhost.y }}
        >
          <p className="font-mono-tabular text-[10px] text-[#F5B800] font-bold">
            No. {touchGhost.char.number}
          </p>
          <p className="font-display text-sm font-bold text-[#FAF6EC] truncate">
            {touchGhost.char.title}
          </p>
        </div>
      )}
    </section>
  );
}
