const STARDUST_DOTS = [
  { left: '6%', top: '14%', size: 3, delay: '0s', duration: '9s' },
  { left: '14%', top: '38%', size: 2, delay: '1.8s', duration: '11s' },
  { left: '9%', top: '68%', size: 3.5, delay: '3.2s', duration: '10s' },
  { left: '21%', top: '24%', size: 2.5, delay: '0.7s', duration: '12s' },
  { left: '27%', top: '82%', size: 2, delay: '4.1s', duration: '9.5s' },
  { left: '34%', top: '12%', size: 3, delay: '2.4s', duration: '10.5s' },
  { left: '42%', top: '52%', size: 2, delay: '5.0s', duration: '13s' },
  { left: '49%', top: '19%', size: 3.5, delay: '1.1s', duration: '8.8s' },
  { left: '56%', top: '76%', size: 2.5, delay: '3.6s', duration: '11.2s' },
  { left: '63%', top: '28%', size: 2, delay: '0.4s', duration: '10.8s' },
  { left: '71%', top: '62%', size: 3, delay: '2.9s', duration: '9.4s' },
  { left: '78%', top: '16%', size: 3.5, delay: '4.6s', duration: '11.8s' },
  { left: '84%', top: '44%', size: 2, delay: '1.5s', duration: '10.2s' },
  { left: '91%', top: '22%', size: 3, delay: '3.9s', duration: '9.1s' },
  { left: '88%', top: '74%', size: 2.5, delay: '0.9s', duration: '12.4s' },
  { left: '95%', top: '56%', size: 2, delay: '2.1s', duration: '10.6s' },
  { left: '18%', top: '90%', size: 3, delay: '5.5s', duration: '11.4s' },
  { left: '67%', top: '89%', size: 2.5, delay: '2.7s', duration: '9.9s' },
  { left: '39%', top: '34%', size: 2, delay: '6.1s', duration: '12.2s' },
  { left: '53%', top: '9%', size: 3, delay: '3.1s', duration: '8.9s' },
];

/**
 * Pure CSS atmospheric backdrop: deep emerald (#0D2B22) fading into pitch-black (#060908)
 * night edges. Golden smoke wisps and twinkling stardust stay still & hidden until
 * the guest clicks/taps the flyer to Go Live.
 */
export function GoldenAtmosphere({ isLive = false }: { isLive?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 no-print"
    >
      {/* Deep emerald green core fading into pitch-black night edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 76% 62% at 50% 20%, rgba(16, 62, 48, 0.92) 0%, rgba(13, 43, 34, 0.96) 42%, rgba(6, 9, 8, 1) 100%)',
        }}
      />

      {/* Live Layer: Curling golden smoke wisps, radiant flares & twinkling stardust */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          isLive ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Soft top & bottom golden radial light flares */}
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[580px] h-[320px] rounded-full opacity-45 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 248, 196, 0.45) 0%, rgba(212, 175, 55, 0.18) 50%, transparent 74%)',
          }}
        />
        <div
          className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-[520px] h-[240px] rounded-full opacity-30 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 184, 0, 0.36) 0%, transparent 72%)',
          }}
        />

        {/* Symmetrical curling golden smoke wisps on left & right margins */}
        <div
          className="absolute -left-24 top-[14%] w-[44vw] max-w-[500px] h-[320px] rounded-full blur-[64px] animate-smoke-left"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(245, 204, 96, 0.38) 0%, rgba(178, 132, 34, 0.14) 50%, transparent 76%)',
          }}
        />
        <div
          className="absolute -left-20 bottom-[10%] w-[44vw] max-w-[520px] h-[280px] rounded-full blur-[70px] animate-smoke-right"
          style={{
            background:
              'radial-gradient(ellipse at 25% 55%, rgba(245, 198, 78, 0.28) 0%, rgba(152, 110, 24, 0.1) 54%, transparent 78%)',
          }}
        />
        <div
          className="absolute -right-24 top-[20%] w-[44vw] max-w-[500px] h-[320px] rounded-full blur-[64px] animate-smoke-right"
          style={{
            background:
              'radial-gradient(ellipse at 70% 50%, rgba(245, 204, 96, 0.36) 0%, rgba(178, 132, 34, 0.13) 50%, transparent 76%)',
          }}
        />
        <div
          className="absolute -right-20 bottom-[12%] w-[42vw] max-w-[480px] h-[260px] rounded-full blur-[70px] animate-smoke-left"
          style={{
            background:
              'radial-gradient(ellipse at 72% 55%, rgba(245, 184, 0, 0.26) 0%, rgba(145, 102, 22, 0.1) 54%, transparent 78%)',
          }}
        />

        {/* Pure CSS animated twinkling gold stardust dots */}
        {STARDUST_DOTS.map((dot, idx) => (
          <span
            key={idx}
            className="absolute rounded-full animate-stardust"
            style={{
              left: dot.left,
              top: dot.top,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
              background:
                'radial-gradient(circle, #FFF8C4 0%, #F5B800 55%, transparent 100%)',
              boxShadow: '0 0 9px rgba(245, 184, 0, 0.9)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
