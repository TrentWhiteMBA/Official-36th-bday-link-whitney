import { useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GoldenAtmosphere } from './components/GoldenAtmosphere';
import { LandingRsvpGate } from './components/LandingRsvpGate';
import { CharacterDraftArena } from './components/CharacterDraftArena';
import { HostAdminPanel } from './components/HostAdminPanel';
import { SoundtrackBar } from './components/SoundtrackBar';
import { useLocalMysteryStore } from './hooks/useLocalMysteryStore';

type ActiveView = 'rsvp' | 'deck' | 'admin';

function MysteryAppShell() {
  const store = useLocalMysteryStore();
  const [view, setView] = useState<ActiveView>('rsvp');
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [gateHint, setGateHint] = useState<string | null>(null);
  const [isLive, setIsLive] = useState(false);
  const [soundtrackPlaying, setSoundtrackPlaying] = useState(false);

  const canEnterDeck = Boolean(
    store.activeGuest && store.activeGuest.attending === 'yes'
  );

  const handleGoLive = () => {
    setIsLive(true);
    setSoundtrackPlaying(true);
  };

  const goTo = (next: ActiveView) => {
    setGateHint(null);
    if (next === 'deck' && !canEnterDeck) {
      setView('rsvp');
      setGateHint(
        'Submit your RSVP (Attending: Yes) below the flyer to unlock the 35-character Draft Hub.'
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const claimedTotal = Object.keys(store.claimsMap).length;

  return (
    <div
      className={`relative min-h-dvh w-full max-w-full overflow-x-clip flex flex-col ${
        isLive ? '' : 'is-static-mode'
      }`}
    >
      <GoldenAtmosphere isLive={isLive} />

      {/* 3-Zone Top Navigation Bar (appears once Live Mode is active or in Host Admin) */}
      {(isLive || view === 'admin') && (
        <header className="no-print sticky top-0 z-30 h-14 w-full border-b border-[#D4AF37]/25 bg-[#070709]/88 backdrop-blur-md">
          <div className="mx-auto max-w-6xl w-full h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-6">
            {/* Zone 1: Brand Wordmark */}
            <button
              type="button"
              onClick={() => goTo('rsvp')}
              className="font-display text-gold-foil text-base sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
            >
              36 Candles
            </button>

            {/* Zone 2: Clean single-line text links */}
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-3 sm:gap-7 text-xs sm:text-sm font-medium min-w-0"
            >
              <button
                type="button"
                onClick={() => goTo('rsvp')}
                className={`min-h-[40px] px-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  view === 'rsvp'
                    ? 'text-[#F5B800] border-[#F5B800]'
                    : 'text-[#FAF6EC]/78 border-transparent hover:text-[#FAF6EC]'
                }`}
              >
                <span className="hidden sm:inline">Invitation &amp; </span>RSVP
              </button>
              <button
                type="button"
                onClick={() => goTo('deck')}
                className={`min-h-[40px] px-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  view === 'deck'
                    ? 'text-[#F5B800] border-[#F5B800]'
                    : 'text-[#FAF6EC]/78 border-transparent hover:text-[#FAF6EC]'
                }`}
              >
                <span className="hidden sm:inline">Character </span>Deck
              </button>
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => goTo(canEnterDeck ? 'deck' : 'rsvp')}
                className="btn-gold-flashy min-h-[36px] sm:min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {canEnterDeck ? 'Draft Role' : 'RSVP Now'}
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-full overflow-x-clip">
        {gateHint && view === 'rsvp' && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4">
            <div
              role="status"
              className="rounded-xl bg-[#133B2F]/90 border border-[#F5B800]/65 px-4 py-3 text-xs sm:text-sm text-[#FFF5CC]"
            >
              {gateHint}
            </div>
          </div>
        )}

        {view === 'rsvp' && (
          <LandingRsvpGate
            activeGuest={store.activeGuest}
            claimsMap={store.claimsMap}
            claimedCount={claimedTotal}
            isLive={isLive}
            soundtrackPlaying={soundtrackPlaying}
            onGoLive={handleGoLive}
            onToggleSoundtrack={() => setSoundtrackPlaying((prev) => !prev)}
            onSubmitRsvp={(input) => {
              const saved = store.submitRsvp(input);
              setGateHint(null);
              return saved;
            }}
            onSwitchGuest={() => {
              store.switchToNewGuest();
              setGateHint(null);
            }}
            onEnterArena={() => {
              setGateHint(null);
              setView('deck');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'deck' && store.activeGuest && (
          <CharacterDraftArena
            activeGuest={store.activeGuest}
            claimsMap={store.claimsMap}
            onClaimCharacter={store.claimCharacter}
            onReleaseMyCharacter={store.releaseMyCharacter}
            onEditRsvp={() => {
              setView('rsvp');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSwitchGuest={() => {
              store.switchToNewGuest();
              setView('rsvp');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'admin' && (
          <HostAdminPanel
            adminUnlocked={adminUnlocked}
            onUnlockAdmin={() => setAdminUnlocked(true)}
            onLockAdmin={() => setAdminUnlocked(false)}
            onClose={() => setView(canEnterDeck ? 'deck' : 'rsvp')}
            allRsvps={store.rsvps}
            claimsMap={store.claimsMap}
            onUnlockCharacter={store.adminUnlockCharacter}
            onReassignGuest={store.adminReassignGuest}
            onAddManualGuest={store.adminAddManualGuest}
            onDeleteRsvp={store.adminDeleteRsvp}
            onExportJson={store.exportBackupJson}
            onImportJson={store.importBackupJson}
          />
        )}
      </main>

      {/* Footer with Host Admin Button for Trent */}
      <footer className="no-print relative z-10 border-t border-[#D4AF37]/20 pt-5 pb-20 sm:pb-16 px-4">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF6EC]/60">
          <p className="text-center sm:text-left">
            <span>36 Candles &amp; A Cold Case</span>
            <span aria-hidden="true" className="mx-2 text-[#D4AF37]/40">
              ·
            </span>
            <span>Saturday, February 6, 2027 · 6:30 PM</span>
            <span aria-hidden="true" className="mx-2 text-[#D4AF37]/40">
              ·
            </span>
            <span>Ida Claire, San Antonio, TX</span>
          </p>

          <button
            type="button"
            onClick={() => {
              setView('admin');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#D4AF37]/38 text-[#F4DC82] hover:border-[#F5B800] hover:text-[#F5B800] font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            Host Admin (Trent)
          </button>
        </div>
      </footer>

      <SoundtrackBar
        isLive={isLive}
        isPlaying={soundtrackPlaying}
        onTogglePlay={() => setSoundtrackPlaying((prev) => !prev)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MysteryAppShell />
    </ErrorBoundary>
  );
}
