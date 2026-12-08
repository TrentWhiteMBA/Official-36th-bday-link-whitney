import { useEffect, useState } from 'react';

export const SOUNDTRACK_TITLE = 'Fever (Instrumental)';
const YOUTUBE_VIDEO_ID = 'VO6ZfFuc8MM';
const YOUTUBE_EMBED_URL = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&playsinline=1&rel=0&modestbranding=1`;

interface SoundtrackBarProps {
  isLive: boolean;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

/**
 * Compact Visible Audio Control Drawer & Bottom-Right Toggle.
 * Stays completely paused and hidden in the initial static state until
 * the guest clicks/taps the flyer to Go Live.
 */
export function SoundtrackBar({
  isLive,
  isPlaying,
  onTogglePlay,
}: SoundtrackBarProps) {
  const [showDrawer, setShowDrawer] = useState(true);

  useEffect(() => {
    if (isPlaying) {
      setShowDrawer(true);
    }
  }, [isPlaying]);

  // Stay silent & hidden until the guest clicks/taps the flyer to Go Live
  if (!isLive && !isPlaying) {
    return null;
  }

  return (
    <>
      {/* Compact Visible Audio Control Drawer with Persistent YouTube Embed */}
      {isPlaying && (
        <div
          className={
            showDrawer
              ? 'no-print fixed bottom-16 right-3.5 z-50 w-[268px] max-w-[calc(100vw-28px)] rounded-2xl bg-[#06120E]/96 backdrop-blur-md border-[1.5px] border-[#F2CF66] p-2.5 shadow-[0_0_28px_rgba(245,198,56,0.34),0_12px_30px_rgba(0,0,0,0.82)]'
              : 'no-print fixed bottom-0 right-0 -z-10 w-[200px] h-[112px] opacity-[0.01] pointer-events-none overflow-hidden'
          }
        >
          {showDrawer && (
            <div className="flex items-center justify-between gap-2 px-0.5 pb-2 text-[11px]">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#D4AF37] font-semibold">
                  Soundtrack Live
                </p>
                <p className="font-display font-bold text-[#FFF8C4] truncate">
                  {SOUNDTRACK_TITLE}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowDrawer(false)}
                  className="px-2 py-1 rounded-md border border-[#D4AF37]/45 text-[#FAF6EC]/85 hover:text-[#F5B800] hover:border-[#F5B800] cursor-pointer"
                >
                  Minimize
                </button>
                <button
                  type="button"
                  onClick={onTogglePlay}
                  aria-label="Pause and mute soundtrack"
                  className="px-2 py-1 rounded-md border border-[#D4AF37]/35 text-[#F5B800] hover:border-[#F5B800] cursor-pointer font-semibold"
                >
                  Mute
                </button>
              </div>
            </div>
          )}

          <div className="w-full aspect-video rounded-xl overflow-hidden bg-black border border-[#D4AF37]/45">
            <iframe
              width="100%"
              height="100%"
              src={YOUTUBE_EMBED_URL}
              title={`Background Soundtrack: ${SOUNDTRACK_TITLE}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen={false}
              className="w-full h-full border-0"
            />
          </div>

          {showDrawer && (
            <p className="text-[10px] text-[#FAF6EC]/62 text-center pt-1.5 leading-tight">
              Tap play above if muted on mobile, or tap Minimize to keep listening.
            </p>
          )}
        </div>
      )}

      {/* Floating Bottom-Right Soundtrack Pill */}
      <div className="no-print fixed bottom-3.5 right-3.5 z-50 max-w-[calc(100vw-28px)] flex items-center gap-1.5">
        {isPlaying && !showDrawer && (
          <button
            type="button"
            onClick={() => setShowDrawer(true)}
            className="min-h-[40px] px-3 py-2 rounded-full bg-[#060908]/94 backdrop-blur-md border-[1.5px] border-[#D4AF37] text-[#FFF8C4] hover:border-[#FFE88A] text-[11px] font-semibold cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.65)] whitespace-nowrap shrink-0"
          >
            Audio Drawer
          </button>
        )}

        <button
          type="button"
          onClick={onTogglePlay}
          aria-pressed={isPlaying}
          aria-label={
            isPlaying
              ? 'Pause or mute background soundtrack'
              : `Play background soundtrack: ${SOUNDTRACK_TITLE}`
          }
          className={`min-h-[40px] px-3.5 py-2 rounded-full bg-[#060908]/94 backdrop-blur-md border-[1.5px] font-display text-xs flex items-center gap-2 cursor-pointer transition-all active:scale-[0.97] min-w-0 ${
            isPlaying
              ? 'border-[#FFE88A] text-[#FFF8C4] shadow-[0_0_24px_rgba(245,198,56,0.42),0_6px_18px_rgba(0,0,0,0.72)]'
              : 'border-[#D4AF37] text-[#F5B800] hover:border-[#FFE88A] shadow-[0_4px_16px_rgba(0,0,0,0.65)]'
          }`}
        >
          <span
            className="shrink-0 flex items-center justify-center"
            aria-hidden="true"
          >
            {isPlaying ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-[#FFE88A]"
              >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-[#D4AF37]"
              >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
          </span>
          <span className="truncate font-semibold tracking-wide">
            {isPlaying
              ? 'Fever Playing (Tap to Mute)'
              : `Play ${SOUNDTRACK_TITLE}`}
          </span>
        </button>
      </div>
    </>
  );
}
