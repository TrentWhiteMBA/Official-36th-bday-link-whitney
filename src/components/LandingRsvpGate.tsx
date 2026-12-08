import { useEffect, useState } from 'react';
import {
  EVENT_DETAILS,
  getCharacterById,
  INVESTIGATOR_SLOTS,
  PRIME_SUSPECTS,
} from '../data/characters';
import type {
  CharacterClaimRecord,
  RsvpFormInput,
  RsvpRecord,
} from '../hooks/useLocalMysteryStore';
import {
  DiamondGoldDivider,
  FiligreeCorners,
  FlyerSilkSmokeWisps,
  GoldStarburst,
  HeroPureGoldApplePedestal,
  OrnateBaroqueCorners,
  UiIcon,
  VintageMagnifierOrnament,
} from './CrestAndFiligree';

interface LandingRsvpGateProps {
  activeGuest: RsvpRecord | null;
  claimsMap: Record<string, CharacterClaimRecord>;
  claimedCount: number;
  isLive: boolean;
  soundtrackPlaying: boolean;
  onGoLive: () => void;
  onToggleSoundtrack: () => void;
  onSubmitRsvp: (input: RsvpFormInput) => RsvpRecord;
  onSwitchGuest: () => void;
  onEnterArena: () => void;
}

export function LandingRsvpGate({
  activeGuest,
  claimsMap,
  claimedCount,
  isLive,
  soundtrackPlaying,
  onGoLive,
  onToggleSoundtrack,
  onSubmitRsvp,
  onSwitchGuest,
  onEnterArena,
}: LandingRsvpGateProps) {
  const [fullName, setFullName] = useState(activeGuest?.fullName ?? '');
  const [guestCount, setGuestCount] = useState<number>(
    activeGuest?.guestCount ?? 1
  );
  const [plusOneName, setPlusOneName] = useState(
    activeGuest?.plusOneName ?? ''
  );
  const [contact, setContact] = useState(activeGuest?.contact ?? '');
  const [attending, setAttending] = useState<'yes' | 'no'>(
    activeGuest?.attending ?? 'yes'
  );
  const [dressCodeConfirmed, setDressCodeConfirmed] = useState<boolean>(
    activeGuest?.dressCodeConfirmed ?? true
  );
  const [rolePreference, setRolePreference] = useState<string>(
    activeGuest?.claimedCharacterId || activeGuest?.rolePreference || 'browse'
  );
  const [dietaryNotes, setDietaryNotes] = useState(
    activeGuest?.dietaryNotes ?? ''
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState<boolean>(
    Boolean(activeGuest)
  );

  useEffect(() => {
    setFullName(activeGuest?.fullName ?? '');
    setGuestCount(activeGuest?.guestCount ?? 1);
    setPlusOneName(activeGuest?.plusOneName ?? '');
    setContact(activeGuest?.contact ?? '');
    setAttending(activeGuest?.attending ?? 'yes');
    setDressCodeConfirmed(activeGuest?.dressCodeConfirmed ?? true);
    setRolePreference(
      activeGuest?.claimedCharacterId || activeGuest?.rolePreference || 'browse'
    );
    setDietaryNotes(activeGuest?.dietaryNotes ?? '');
    setFormError(null);
    setShowConfirmation(Boolean(activeGuest));
  }, [activeGuest]);

  const handleFlyerTap = () => {
    if (!isLive) {
      onGoLive();
    } else if (!soundtrackPlaying) {
      onToggleSoundtrack();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      onSubmitRsvp({
        fullName,
        contact,
        attending,
        guestCount,
        plusOneName: guestCount > 1 ? plusOneName : '',
        dressCodeConfirmed: attending === 'yes' ? dressCodeConfirmed : false,
        rolePreference: attending === 'yes' ? rolePreference : '',
        dietaryNotes,
      });
      setShowConfirmation(true);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Please check your RSVP details.'
      );
    }
  };

  const confirmedRoleChar = activeGuest?.claimedCharacterId
    ? getCharacterById(activeGuest.claimedCharacterId)
    : activeGuest?.rolePreference && activeGuest.rolePreference !== 'browse'
      ? getCharacterById(activeGuest.rolePreference)
      : undefined;

  return (
    <section className="mx-auto w-full max-w-2xl px-3 py-5 sm:px-6 sm:py-7 overflow-x-clip flex flex-col gap-6 sm:gap-7">
      {/* ================= TOP: TAP-TO-GO-LIVE INVITATION FLYER ================= */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleFlyerTap}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleFlyerTap();
          }
        }}
        aria-label={
          isLive
            ? 'Live birthday mystery flyer active'
            : 'Click or tap flyer to go live with animations and soundtrack'
        }
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#0E3327]/96 via-[#0D2B22]/98 to-[#060908]/98 frame-gold-double ${
          isLive ? 'frame-gold-live-sheen' : ''
        } flex flex-col justify-between cursor-pointer transition-transform duration-300 active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800]`}
      >
        <OrnateBaroqueCorners size={54} inset="inset-2" />
        <FlyerSilkSmokeWisps isLive={isLive} />

        {/* 4-point starburst border glints (awake in Live Mode) */}
        <GoldStarburst
          size={26}
          className="absolute top-2 left-[22%] z-20"
          delay="0.2s"
        />
        <GoldStarburst
          size={28}
          className="absolute top-2 right-[18%] z-20"
          delay="1.6s"
        />

        {/* Subtle Tap-to-Go-Live Pill at Top of Flyer */}
        <div className="relative z-20 flex justify-center pt-5 px-4">
          {!isLive ? (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#060908]/88 border border-[#F2CF66]/85 text-[#FFF8C4] text-[11px] sm:text-xs font-semibold tracking-wide shadow-[0_4px_16px_rgba(0,0,0,0.55)]">
              <span aria-hidden="true">✨</span>
              <span>Click / Tap Flyer to Go Live</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#060908]/80 border border-[#FFE88A]/85 text-[#FFE88A] text-[11px] font-semibold tracking-wider shadow-[0_0_18px_rgba(245,198,56,0.35)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5B800]" />
              <span>
                Live Mode Active ·{' '}
                {soundtrackPlaying ? 'Fever Playing' : 'Tap to Resume Audio'}
              </span>
            </span>
          )}
        </div>

        {/* BAND 1: Heroic Crisp 3D Pure-Gold Apple Seated in Ornate Baroque Scroll Pedestal */}
        <div className="relative z-10 px-5 pt-2 pb-1 sm:px-9 text-center">
          <HeroPureGoldApplePedestal />
        </div>

        {/* BAND 2: Layered Warm Ivory Scroll Ribbon Banner with Gold Trim & Swallowtail Ends */}
        <div className="relative z-20 px-3 sm:px-6 -mt-2 mb-3">
          {/* Swallowtail Left & Right Ribbon Tails tucked cleanly inside flyer */}
          <div className="relative mx-auto max-w-[540px]">
            {/* Upper Ribbon Tier: 36 CANDLES & A COLD CASE */}
            <div className="relative z-20 mx-3 sm:mx-6 rounded-t-2xl rounded-b-md bg-gradient-to-b from-[#FCF7E8] via-[#F5E9CA] to-[#E9D7AA] border-2 border-[#E8BE48] px-4 py-3 sm:px-6 sm:py-3.5 text-center shadow-[inset_0_2px_0_rgba(255,255,255,0.92),0_8px_20px_rgba(0,0,0,0.42)]">
              <GoldStarburst
                size={24}
                className="absolute -top-3 left-2 z-30"
                delay="0.4s"
              />
              <GoldStarburst
                size={26}
                className="absolute -top-3 right-2 z-30"
                delay="1.5s"
              />
              <h1 className="font-display text-gold-embossed-ribbon text-[clamp(1.65rem,7.2vw,2.75rem)] font-extrabold leading-[1.06] tracking-tight text-balance">
                36 CANDLES
                <span className="block text-[0.68em] tracking-[0.06em] mt-0.5">
                  &amp; A COLD CASE
                </span>
              </h1>
            </div>

            {/* Lower Ribbon Tier: Whitney's Golden Apple Birthday Mystery with Swallowtail Ends */}
            <div className="relative z-10 -mt-1.5 flex items-center justify-center">
              {/* Left Forked Swallowtail End */}
              <svg
                viewBox="0 0 32 76"
                className="w-5 sm:w-7 h-16 sm:h-[74px] -mr-2 shrink-0 drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]"
                aria-hidden="true"
              >
                <path
                  d="M32 6L2 14L14 38L2 62L32 70V6Z"
                  fill="#E4D1A1"
                  stroke="#D4A429"
                  strokeWidth="2"
                />
                <path d="M32 6L22 16V60L32 70V6Z" fill="#B58622" fillOpacity="0.35" />
              </svg>

              {/* Center Cream Script Ribbon */}
              <div className="relative flex-1 rounded-xl bg-gradient-to-b from-[#FAF4E3] via-[#F2E5C4] to-[#E5D1A2] border-2 border-[#E4BA44] px-4 py-3.5 sm:px-7 sm:py-4 text-center shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_12px_26px_rgba(0,0,0,0.5)]">
                <p className="font-display italic text-xl sm:text-3xl font-bold text-ink-gold-halo leading-tight text-balance">
                  {EVENT_DETAILS.subtitle}
                </p>

                <div className="hidden sm:block absolute -bottom-7 -right-3 z-30 pointer-events-none">
                  <VintageMagnifierOrnament />
                </div>
              </div>

              {/* Right Forked Swallowtail End */}
              <svg
                viewBox="0 0 32 76"
                className="w-5 sm:w-7 h-16 sm:h-[74px] -ml-2 shrink-0 drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]"
                aria-hidden="true"
              >
                <path
                  d="M0 6L30 14L18 38L30 62L0 70V6Z"
                  fill="#E4D1A1"
                  stroke="#D4A429"
                  strokeWidth="2"
                />
                <path d="M0 6L10 16V60L0 70V6Z" fill="#B58622" fillOpacity="0.35" />
              </svg>
            </div>
          </div>

          {/* Dedication directly beneath the ribbon in champagne-gold serif (like the attachment) */}
          <p className="font-display text-sm sm:text-base font-semibold text-[#FFF4CC] max-w-md mx-auto text-center leading-snug mt-4 px-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
            {EVENT_DETAILS.dedication}
          </p>
        </div>

        {/* BAND 3: Deep Emerald Event Details & Diamond Gold Dividers */}
        <div className="relative z-10 px-6 pt-5 pb-10 sm:px-10 sm:pt-6 sm:pb-11 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-xs tracking-[0.22em] text-[#D4AF37] font-semibold uppercase">
                A Murder Mystery Dinner
              </p>
              <p className="text-lg sm:text-xl font-bold text-[#FAF6EC] mt-1">
                {EVENT_DETAILS.dateLine}{' '}
                <span aria-hidden="true" className="text-[#D4AF37] mx-1">
                  ·
                </span>{' '}
                {EVENT_DETAILS.timeLine}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="flex items-start gap-3">
                <UiIcon
                  name="mapPin"
                  className="w-4 h-4 text-[#F5B800] shrink-0 mt-1"
                />
                <div className="min-w-0">
                  <p className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
                    {EVENT_DETAILS.venueName}
                  </p>
                  <p className="text-xs sm:text-sm text-[#FAF6EC]/88 mt-0.5">
                    {EVENT_DETAILS.venueAddress}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs font-medium">
                    <a
                      href={EVENT_DETAILS.venueUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[#F5B800] hover:text-[#ffd24d] underline underline-offset-4 transition-colors"
                    >
                      <span>Venue Website</span>
                      <UiIcon name="external" className="w-3 h-3" />
                    </a>
                    <span aria-hidden="true" className="text-[#D4AF37]/40">
                      /
                    </span>
                    <a
                      href={EVENT_DETAILS.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[#FAF6EC]/85 hover:text-[#F5B800] underline underline-offset-4 transition-colors"
                    >
                      <span>Directions</span>
                      <UiIcon name="external" className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <UiIcon
                  name="shirt"
                  className="w-4 h-4 text-[#F5B800] shrink-0 mt-1"
                />
                <div>
                  <p className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
                    Dress Code
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#FAF6EC] mt-0.5">
                    {EVENT_DETAILS.dressCodeTitle}
                  </p>
                  <p className="text-xs text-[#FFF8C4]/90 mt-0.5">
                    {EVENT_DETAILS.dressCodeDetail}
                  </p>
                </div>
              </div>
            </div>

            <DiamondGoldDivider className="pt-1" />

            <div className="text-center space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#FFF8C4]">
                {EVENT_DETAILS.rsvpDeadline}
              </p>
              <p className="text-xs sm:text-[13px] text-[#FAF6EC]/82 max-w-lg mx-auto leading-relaxed italic">
                &ldquo;{EVENT_DETAILS.tagline}&rdquo;
              </p>
            </div>
          </div>

          {!isLive ? (
            <div className="mt-5 pt-4 border-t border-[#D4AF37]/25 text-center space-y-2.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onGoLive();
                }}
                className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-gradient-to-b from-[#FFF4B8] via-[#F5B800] to-[#C88B00] text-[#060908] font-bold text-sm border border-[#FFF8C4] shadow-[0_6px_22px_rgba(245,184,0,0.35)] hover:brightness-105 active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span aria-hidden="true">✨</span>
                <span>Go Live to Enter &amp; RSVP</span>
                <UiIcon name="arrowRight" className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-[#FAF6EC]/62">
                Tap the flyer or button above to activate live effects, soundtrack &amp; RSVP
              </p>
            </div>
          ) : (
            <div className="mt-5 pt-3.5 border-t border-[#D4AF37]/25 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-1.5 px-2 text-xs text-center text-[#FAF6EC]/80">
              <span className="inline-flex items-center gap-1.5">
                <UiIcon
                  name="calendar"
                  className="w-3.5 h-3.5 text-[#D4AF37] shrink-0"
                />
                <span>15 Prime Suspects · 20 Investigators</span>
              </span>
              <span className="font-mono-tabular font-semibold text-[#FFF8C4] whitespace-nowrap">
                {35 - claimedCount} of 35 roles open
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ================= BOTTOM: EMERALD & GOLD RSVP CARD (UNLOCKS ONLY WHEN LIVE) ================= */}
      {isLive && (
        <div
          id="rsvp-section"
          className="relative overflow-hidden rounded-3xl bg-[#0B221B]/96 frame-gold-double p-5 sm:p-7"
        >
        <FiligreeCorners size={24} inset="inset-2" />
        <GoldStarburst
          size={22}
          className="absolute top-1.5 right-6 z-20"
          delay="0.8s"
        />

        <div className="relative z-10">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#D4AF37] font-semibold uppercase">
                Guest RSVP · By January 20th
              </p>
              <h2 className="font-display text-gold-foil text-2xl sm:text-3xl font-bold mt-1">
                {showConfirmation && activeGuest
                  ? 'RSVP Confirmed'
                  : 'Reserve Your Seat at Ida Claire'}
              </h2>
            </div>

            {activeGuest && showConfirmation && (
              <button
                type="button"
                onClick={() => setShowConfirmation(false)}
                className="min-h-[36px] px-3 py-1 rounded-lg border border-[#D4AF37]/45 text-xs font-semibold text-[#F4DC82] hover:border-[#F5B800] cursor-pointer"
              >
                Edit RSVP
              </button>
            )}
          </div>

          {/* CLEAR CONFIRMATION SUMMARY AFTER SUBMITTING */}
          {showConfirmation && activeGuest ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl bg-[#061410] border border-[#F2CF66]/65 p-4 sm:p-5 space-y-3 shadow-[0_0_24px_rgba(245,198,56,0.14)]">
                <div className="flex items-center gap-2.5 text-[#FFE88A]">
                  <div className="w-8 h-8 rounded-full bg-[#F5B800]/20 border border-[#F5B800] flex items-center justify-center shrink-0">
                    <UiIcon name="check" className="w-4 h-4 text-[#F5B800]" />
                  </div>
                  <div>
                    <p className="text-sm sm:text-base font-bold text-[#FAF6EC]">
                      {activeGuest.attending === 'yes'
                        ? `You’re on the list, ${activeGuest.fullName}!`
                        : `Regrets saved for ${activeGuest.fullName}`}
                    </p>
                    <p className="text-xs text-[#FAF6EC]/70">
                      {activeGuest.attending === 'yes'
                        ? 'Trent has your reservation for Saturday, February 6, 2027 at 6:30 PM.'
                        : 'You can update your RSVP anytime before January 20th.'}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#D4AF37]/25 text-xs">
                  <div>
                    <dt className="text-[#D4AF37] uppercase tracking-wider text-[10px] font-semibold">
                      Full Name
                    </dt>
                    <dd className="text-[#FAF6EC] font-semibold mt-0.5">
                      {activeGuest.fullName}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[#D4AF37] uppercase tracking-wider text-[10px] font-semibold">
                      Email / Phone
                    </dt>
                    <dd className="text-[#FAF6EC] font-medium mt-0.5 break-all">
                      {activeGuest.contact}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[#D4AF37] uppercase tracking-wider text-[10px] font-semibold">
                      Party Size
                    </dt>
                    <dd className="text-[#FAF6EC] font-medium mt-0.5">
                      {(activeGuest.guestCount ?? 1) === 1
                        ? '1 Guest (Just Me)'
                        : `${activeGuest.guestCount} Guests${
                            activeGuest.plusOneName
                              ? ` · +1: ${activeGuest.plusOneName}`
                              : ''
                          }`}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[#D4AF37] uppercase tracking-wider text-[10px] font-semibold">
                      Yellow Accent Dress Code
                    </dt>
                    <dd className="text-[#FFF8C4] font-semibold mt-0.5">
                      {activeGuest.attending === 'no'
                        ? 'Not Attending'
                        : activeGuest.dressCodeConfirmed !== false
                          ? 'Confirmed — Accented in Yellow'
                          : 'Pending Yellow Accent'}
                    </dd>
                  </div>

                  <div className="sm:col-span-2">
                    <dt className="text-[#D4AF37] uppercase tracking-wider text-[10px] font-semibold">
                      Role Assignment / Preference
                    </dt>
                    <dd className="text-[#F5B800] font-bold mt-0.5">
                      {activeGuest.attending === 'no'
                        ? 'None (Regrets)'
                        : confirmedRoleChar
                          ? `${confirmedRoleChar.pool === 'suspect' ? 'Prime Suspect' : 'Investigator'} #${confirmedRoleChar.number} — ${confirmedRoleChar.title}`
                          : 'Open — Choose your card in the Character Deck'}
                    </dd>
                  </div>

                  {activeGuest.dietaryNotes && (
                    <div className="sm:col-span-2">
                      <dt className="text-[#D4AF37] uppercase tracking-wider text-[10px] font-semibold">
                        Dietary Notes
                      </dt>
                      <dd className="text-[#FAF6EC]/85 mt-0.5">
                        {activeGuest.dietaryNotes}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                {activeGuest.attending === 'yes' && (
                  <button
                    type="button"
                    onClick={onEnterArena}
                    className="btn-gold-flashy flex-1 min-h-[48px] px-5 py-3 rounded-xl font-bold text-sm active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Open Interactive Character Deck</span>
                    <UiIcon name="arrowRight" className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onSwitchGuest();
                    setShowConfirmation(false);
                  }}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D4AF37]/45 text-xs font-semibold text-[#FAF6EC]/85 hover:text-[#F5B800] hover:border-[#F5B800] transition-colors cursor-pointer"
                >
                  RSVP Another Guest
                </button>
              </div>
            </div>
          ) : (
            /* COMPACT EMERALD & GOLD RSVP FORM */
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="rsvp-fullname"
                    className="block text-xs font-semibold text-[#FFF8C4] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="rsvp-fullname"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Jordan Ellis"
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#061410] border border-[#D4AF37]/40 text-[#FAF6EC] placeholder:text-[#FAF6EC]/35 text-sm focus:outline-none focus:border-[#F5B800] focus:ring-2 focus:ring-[#F5B800]/25 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rsvp-guestcount"
                    className="block text-xs font-semibold text-[#FFF8C4] mb-1.5"
                  >
                    Guest Count / Plus-One
                  </label>
                  <select
                    id="rsvp-guestcount"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#061410] border border-[#D4AF37]/40 text-[#FAF6EC] text-sm focus:outline-none focus:border-[#F5B800] focus:ring-2 focus:ring-[#F5B800]/25 transition-colors"
                  >
                    <option value={1}>1 Guest (Just Me)</option>
                    <option value={2}>2 Guests (Me + Plus-One)</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                  </select>
                </div>
              </div>

              {guestCount > 1 && (
                <div>
                  <label
                    htmlFor="rsvp-plusone"
                    className="block text-xs font-semibold text-[#FFF8C4] mb-1.5"
                  >
                    Plus-One / Additional Guest Name(s)
                  </label>
                  <input
                    id="rsvp-plusone"
                    type="text"
                    maxLength={80}
                    value={plusOneName}
                    onChange={(e) => setPlusOneName(e.target.value)}
                    placeholder="e.g. Taylor Morgan"
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#061410] border border-[#D4AF37]/40 text-[#FAF6EC] placeholder:text-[#FAF6EC]/35 text-sm focus:outline-none focus:border-[#F5B800] focus:ring-2 focus:ring-[#F5B800]/25 transition-colors"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="rsvp-contact"
                    className="block text-xs font-semibold text-[#FFF8C4] mb-1.5"
                  >
                    Email or Phone
                  </label>
                  <input
                    id="rsvp-contact"
                    type="text"
                    required
                    minLength={3}
                    maxLength={120}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="(210) 555-0194 or email@example.com"
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#061410] border border-[#D4AF37]/40 text-[#FAF6EC] placeholder:text-[#FAF6EC]/35 text-sm focus:outline-none focus:border-[#F5B800] focus:ring-2 focus:ring-[#F5B800]/25 transition-colors"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#FFF8C4] mb-1.5">
                    Attending?
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className={`min-h-[46px] px-2.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        attending === 'yes'
                          ? 'btn-gold-flashy font-bold'
                          : 'bg-[#061410] text-[#FAF6EC]/80 border-[#D4AF37]/35 hover:border-[#D4AF37]/70'
                      }`}
                    >
                      Yes, Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      className={`min-h-[46px] px-2.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        attending === 'no'
                          ? 'bg-[#FAF6EC] text-[#060908] border-[#FAF6EC] font-bold'
                          : 'bg-[#061410] text-[#FAF6EC]/80 border-[#D4AF37]/35 hover:border-[#D4AF37]/70'
                      }`}
                    >
                      No, Regrets
                    </button>
                  </div>
                </div>
              </div>

              {attending === 'yes' && (
                <>
                  {/* Dress Code Confirmation (Yellow Accent) */}
                  <label
                    htmlFor="rsvp-dresscode"
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      dressCodeConfirmed
                        ? 'bg-[#12362B]/85 border-[#F5B800]/75'
                        : 'bg-[#061410] border-[#D4AF37]/35 hover:border-[#D4AF37]/65'
                    }`}
                  >
                    <input
                      id="rsvp-dresscode"
                      type="checkbox"
                      checked={dressCodeConfirmed}
                      onChange={(e) => setDressCodeConfirmed(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[#F5B800] rounded shrink-0 cursor-pointer"
                    />
                    <span className="text-xs leading-snug text-[#FAF6EC]">
                      <strong className="text-[#FFE88A]">
                        Dress Code Confirmed (Yellow Accent):
                      </strong>{' '}
                      I&apos;ll wear Vintage Southern Prep &amp; Faculty Chic
                      accented in Yellow!
                    </span>
                  </label>

                  {/* Role Preference Selector (#01–#15 Prime Suspects & #01–#20 Investigators) */}
                  <div>
                    <label
                      htmlFor="rsvp-rolepref"
                      className="block text-xs font-semibold text-[#FFF8C4] mb-1.5"
                    >
                      Role Preference{' '}
                      <span className="text-[#FAF6EC]/55 font-normal">
                        (Prime Suspect #01–#15 or Investigator #01–#20)
                      </span>
                    </label>
                    <select
                      id="rsvp-rolepref"
                      value={rolePreference}
                      onChange={(e) => setRolePreference(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#061410] border border-[#D4AF37]/40 text-[#FAF6EC] text-sm focus:outline-none focus:border-[#F5B800] focus:ring-2 focus:ring-[#F5B800]/25 transition-colors"
                    >
                      <option value="browse">
                        Let me browse &amp; claim in the Character Deck
                      </option>
                      <optgroup label="Prime Suspects (#01–#15)">
                        {PRIME_SUSPECTS.map((char) => {
                          const holder = claimsMap[char.id];
                          const takenByOther = Boolean(
                            holder && holder.claimedByRsvpId !== activeGuest?.id
                          );
                          return (
                            <option
                              key={char.id}
                              value={char.id}
                              disabled={takenByOther}
                            >
                              Prime Suspect #{char.number} — {char.title}
                              {takenByOther
                                ? ` (Claimed by ${holder.claimedByName})`
                                : ''}
                            </option>
                          );
                        })}
                      </optgroup>
                      <optgroup label="Faculty / Booster Investigators (#01–#20)">
                        {INVESTIGATOR_SLOTS.map((char, idx) => {
                          const slotNum = String(idx + 1).padStart(2, '0');
                          const holder = claimsMap[char.id];
                          const takenByOther = Boolean(
                            holder && holder.claimedByRsvpId !== activeGuest?.id
                          );
                          return (
                            <option
                              key={char.id}
                              value={char.id}
                              disabled={takenByOther}
                            >
                              Investigator #{slotNum} — {char.title}
                              {takenByOther
                                ? ` (Claimed by ${holder.claimedByName})`
                                : ''}
                            </option>
                          );
                        })}
                      </optgroup>
                    </select>
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="rsvp-dietary"
                  className="block text-xs font-semibold text-[#FFF8C4] mb-1.5"
                >
                  Dietary Notes{' '}
                  <span className="text-[#FAF6EC]/45 font-normal">
                    (optional)
                  </span>
                </label>
                <input
                  id="rsvp-dietary"
                  type="text"
                  maxLength={300}
                  value={dietaryNotes}
                  onChange={(e) => setDietaryNotes(e.target.value)}
                  placeholder="Allergies, vegetarian, gluten-free, etc."
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#061410] border border-[#D4AF37]/40 text-[#FAF6EC] placeholder:text-[#FAF6EC]/35 text-sm focus:outline-none focus:border-[#F5B800] focus:ring-2 focus:ring-[#F5B800]/25 transition-colors"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs text-amber-300 bg-amber-950/55 border border-amber-500/40 rounded-xl px-4 py-2.5"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="btn-gold-flashy w-full min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-sm active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Submit RSVP</span>
                <UiIcon name="arrowRight" className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
        </div>
      )}
    </section>
  );
}
