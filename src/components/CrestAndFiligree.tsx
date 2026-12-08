import type { CharacterRole } from '../data/characters';

/**
 * Razor-sharp 4-point white-gold starburst flare (matches flyer glints)
 */
export function GoldStarburst({
  size = 24,
  className = '',
  delay = '0s',
}: {
  size?: number;
  className?: string;
  delay?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      style={{ animationDelay: delay }}
      className={`pointer-events-none animate-star-glint ${className}`}
    >
      <defs>
        <radialGradient id="starBloom" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="32%" stopColor="#FFE98A" stopOpacity="0.85" />
          <stop offset="68%" stopColor="#F5B800" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F5B800" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="14" fill="url(#starBloom)" />
      <path
        d="M18 1L20.1 15.2L35 18L20.1 20.8L18 35L15.9 20.8L1 18L15.9 15.2L18 1Z"
        fill="#FFFDF0"
      />
      <path
        d="M18 7L19.1 16.5L29 18L19.1 19.5L18 29L16.9 19.5L7 18L16.9 16.5L18 7Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/**
 * Ultra-Shiny Mirror-Chrome 24k Golden Apple fused with Magnifying Glass Crest
 */
export function GoldenAppleCrest({
  size = 96,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Radiant multi-layered golden halo */}
      <div
        aria-hidden="true"
        className="absolute -inset-2 rounded-full blur-2xl opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,180,0.72) 0%, rgba(245,184,0,0.44) 42%, transparent 74%)',
        }}
      />
      <GoldStarburst
        size={Math.round(size * 0.34)}
        className="absolute -top-1 left-0 z-20"
        delay="0s"
      />
      <GoldStarburst
        size={Math.round(size * 0.28)}
        className="absolute top-2 -right-1 z-20"
        delay="1.4s"
      />

      <svg
        viewBox="0 0 140 140"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Mirror-Polished Golden Apple and Magnifying Glass Crest"
        className="relative z-10 animate-apple-glow"
      >
        <defs>
          {/* Mirror-chrome 24k gold apple body */}
          <radialGradient id="appleGold3D" cx="32%" cy="26%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="14%" stopColor="#FFF8CC" />
            <stop offset="34%" stopColor="#FFD85E" />
            <stop offset="56%" stopColor="#C98A0F" />
            <stop offset="76%" stopColor="#5C3603" />
            <stop offset="91%" stopColor="#E6B22D" />
            <stop offset="100%" stopColor="#FFF0A8" />
          </radialGradient>
          {/* Secondary glossy reflection sweep across lower-right cheek */}
          <linearGradient id="appleChromeBounce" x1="15%" y1="10%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="28%" stopColor="#FFE98A" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#4A2B02" stopOpacity="0.45" />
            <stop offset="86%" stopColor="#FFE173" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="rimGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="24%" stopColor="#FFE78C" />
            <stop offset="52%" stopColor="#B87E0F" />
            <stop offset="76%" stopColor="#FFF6C4" />
            <stop offset="100%" stopColor="#D49B1B" />
          </linearGradient>
          <linearGradient id="handleGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4D2D04" />
            <stop offset="28%" stopColor="#FFE687" />
            <stop offset="52%" stopColor="#FFFFFF" />
            <stop offset="74%" stopColor="#B3790B" />
            <stop offset="100%" stopColor="#3B2102" />
          </linearGradient>
          <radialGradient id="lensGlass" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.78)" />
            <stop offset="35%" stopColor="rgba(255,230,130,0.22)" />
            <stop offset="100%" stopColor="rgba(9,34,26,0.76)" />
          </radialGradient>
        </defs>

        {/* Outer bright gold filigree ring */}
        <circle
          cx="66"
          cy="68"
          r="56"
          stroke="url(#rimGold)"
          strokeWidth="1.5"
          strokeOpacity="0.72"
          strokeDasharray="3 4"
        />

        {/* Mirror-chrome magnifying glass handle */}
        <g transform="rotate(42 93 95)">
          <rect
            x="92"
            y="88"
            width="12"
            height="34"
            rx="5.5"
            fill="url(#handleGold)"
            stroke="url(#rimGold)"
            strokeWidth="1.5"
          />
          <rect x="90.5" y="85" width="15" height="6.5" rx="2.5" fill="url(#rimGold)" />
          <rect x="92" y="116" width="12" height="4.5" rx="2" fill="url(#rimGold)" />
        </g>

        {/* Mirror-gold stem & sculptural leaf */}
        <path
          d="M65 36C65 25 69 17 75 13"
          stroke="url(#rimGold)"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M67 27C77 15 91 15 96 23C88 31 76 32 67 27Z"
          fill="url(#appleGold3D)"
          stroke="#FFF9D6"
          strokeWidth="1.2"
        />
        <path
          d="M72 25C79 20 86 19 91 22"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />

        {/* Sculpted Mirror-Chrome 24k Golden Apple Body */}
        <path
          d="M65 40C55 34 38 35 31 48C23 63 27 88 41 103C48 110 56 112 65 107C74 112 82 110 89 103C103 88 107 63 99 48C92 35 75 34 65 40Z"
          fill="url(#appleGold3D)"
          stroke="url(#rimGold)"
          strokeWidth="2.4"
        />
        <path
          d="M65 40C55 34 38 35 31 48C23 63 27 88 41 103C48 110 56 112 65 107C74 112 82 110 89 103C103 88 107 63 99 48C92 35 75 34 65 40Z"
          fill="url(#appleChromeBounce)"
          fillOpacity="0.45"
        />

        {/* High-gloss curved window reflection on upper-left cheek */}
        <ellipse
          cx="43"
          cy="56"
          rx="7.5"
          ry="13"
          transform="rotate(24 43 56)"
          fill="#FFFFFF"
          fillOpacity="0.68"
        />
        <path
          d="M36 53C33 62 34 73 39 83"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
        {/* Crisp bounced gold rim shine on bottom-right */}
        <path
          d="M95 75C94 86 88 95 79 101"
          stroke="#FFF7CC"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />

        {/* Fused Chrome-Gold Magnifying Glass Bezel */}
        <circle
          cx="65"
          cy="73"
          r="22.5"
          fill="url(#lensGlass)"
          stroke="url(#rimGold)"
          strokeWidth="4.2"
        />
        <circle
          cx="65"
          cy="73"
          r="18"
          stroke="#FFFFFF"
          strokeWidth="1.1"
          strokeOpacity="0.85"
        />

        <text
          x="65"
          y="79"
          textAnchor="middle"
          fill="#FFFDF0"
          fontFamily="'Playfair Display', Georgia, serif"
          fontWeight="800"
          fontSize="18.5"
          letterSpacing="0.5"
        >
          36
        </text>

        <path
          d="M51 66C54 58 61 55 69 56"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
      </svg>
    </div>
  );
}

/**
 * Ornate Vintage Gold Filigree Corner Flourishes (Bright Metallic Gold)
 */
export function FiligreeCorners({
  size = 28,
  inset = 'inset-2',
  color = '#F4D26A',
}: {
  size?: number;
  inset?: string;
  color?: string;
}) {
  const CornerSvg = ({ className }: { className: string }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`absolute pointer-events-none drop-shadow-[0_0_6px_rgba(245,198,56,0.45)] ${className}`}
    >
      <path
        d="M2 34V10C2 5.58 5.58 2 10 2H34"
        stroke={color}
        strokeWidth="1.65"
        strokeOpacity="0.95"
      />
      <path
        d="M7 28V12C7 9.24 9.24 7 12 7H28"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.72"
      />
      <path
        d="M11 11C15 11 17 8 17 4M11 11C11 15 8 17 4 17"
        stroke={color}
        strokeWidth="1.25"
        strokeOpacity="0.92"
        strokeLinecap="round"
      />
      <circle cx="11" cy="11" r="2" fill="#FFF8D2" />
    </svg>
  );

  return (
    <div aria-hidden="true" className={`absolute ${inset} pointer-events-none`}>
      <CornerSvg className="top-0 left-0" />
      <CornerSvg className="top-0 right-0 scale-x-[-1]" />
      <CornerSvg className="bottom-0 left-0 scale-y-[-1]" />
      <CornerSvg className="bottom-0 right-0 scale-[-1]" />
    </div>
  );
}

/**
 * Lavish Baroque Acanthus Gold Corner Ornaments (inspired by the luxury gold flyer attachment)
 */
export function OrnateBaroqueCorners({
  size = 64,
  inset = 'inset-2',
}: {
  size?: number;
  inset?: string;
}) {
  const BaroqueCorner = ({ className }: { className: string }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={`absolute pointer-events-none drop-shadow-[0_0_8px_rgba(245,198,56,0.45)] ${className}`}
    >
      <defs>
        <linearGradient id="baroqueGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFCE0" />
          <stop offset="28%" stopColor="#FFE17A" />
          <stop offset="56%" stopColor="#D49B1B" />
          <stop offset="82%" stopColor="#FFF2B0" />
          <stop offset="100%" stopColor="#8A5C08" />
        </linearGradient>
      </defs>
      {/* Double ornate corner rail */}
      <path
        d="M4 92V14C4 8.5 8.5 4 14 4H92"
        stroke="url(#baroqueGoldGrad)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M11 86V18C11 14 14 11 18 11H86"
        stroke="url(#baroqueGoldGrad)"
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      {/* Acanthus corner fan & curled baroque scrolls */}
      <path
        d="M12 12C24 12 31 19 31 31C19 31 12 24 12 12Z"
        fill="url(#baroqueGoldGrad)"
        fillOpacity="0.32"
        stroke="url(#baroqueGoldGrad)"
        strokeWidth="1.5"
      />
      <path
        d="M16 16C26 17 34 22 40 16C45 11 55 11 60 16C64 20 60 27 54 25C49 23 50 17 55 17"
        stroke="url(#baroqueGoldGrad)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 16C17 26 22 34 16 40C11 45 11 55 16 60C20 64 27 60 25 54C23 49 17 50 17 55"
        stroke="url(#baroqueGoldGrad)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Secondary flourishes extending along top & left edges */}
      <path
        d="M42 15C50 6 66 5 77 12C70 15 62 15 56 12"
        stroke="url(#baroqueGoldGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15 42C6 50 5 66 12 77C15 70 15 62 12 56"
        stroke="url(#baroqueGoldGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Corner fleur-de-lis filigree curl */}
      <path
        d="M28 28C37 25 44 30 42 38C40 43 32 42 33 36C34 32 39 32 39 36"
        stroke="url(#baroqueGoldGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M28 28C25 37 30 44 38 42"
        stroke="url(#baroqueGoldGrad)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="19" cy="19" r="3" fill="#FFFDF0" stroke="#B57B0C" strokeWidth="1" />
      <circle cx="48" cy="19" r="1.8" fill="#FFF8CC" />
      <circle cx="19" cy="48" r="1.8" fill="#FFF8CC" />
    </svg>
  );

  return (
    <div aria-hidden="true" className={`absolute ${inset} pointer-events-none z-[6]`}>
      <BaroqueCorner className="top-0 left-0" />
      <BaroqueCorner className="top-0 right-0 scale-x-[-1]" />
      <BaroqueCorner className="bottom-0 left-0 scale-y-[-1]" />
      <BaroqueCorner className="bottom-0 right-0 scale-[-1]" />
    </div>
  );
}

/**
 * Heroic Crisp 3D Pure-Gold Mirror-Polished Apple seated in a Symmetrical Baroque Gold Pedestal
 * (Combines the opulent baroque acanthus cradle from the attachment with a razor-sharp solid 24k gold apple)
 */
export function HeroPureGoldApplePedestal({
  className = '',
}: {
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[300px] sm:max-w-[330px] flex items-center justify-center ${className}`}
    >
      {/* Pulsing radiant 24k golden halo behind the pure-gold apple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full blur-2xl opacity-75 animate-apple-glow"
        style={{
          background:
            'radial-gradient(circle, rgba(255,248,196,0.75) 0%, rgba(245,184,0,0.44) 44%, transparent 74%)',
        }}
      />

      {/* Razor-sharp 4-point starburst glints */}
      <GoldStarburst
        size={34}
        className="absolute top-6 left-[24%] z-30"
        delay="0s"
      />
      <GoldStarburst
        size={26}
        className="absolute top-12 right-[23%] z-30"
        delay="1.3s"
      />
      <GoldStarburst
        size={22}
        className="absolute top-1 right-[35%] z-30"
        delay="2.1s"
      />

      <svg
        viewBox="0 0 320 176"
        className="relative z-10 w-full h-auto animate-apple-glow"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Crisp 3D Pure Gold Apple Crest with Ornate Baroque Pedestal"
      >
        <defs>
          {/* Ultra-crisp pure 24k mirror-chrome gold apple gradient */}
          <radialGradient id="pureGoldAppleBody" cx="31%" cy="24%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="11%" stopColor="#FFFBE0" />
            <stop offset="28%" stopColor="#FFE169" />
            <stop offset="50%" stopColor="#F5B800" />
            <stop offset="70%" stopColor="#A66B05" />
            <stop offset="84%" stopColor="#5C3602" />
            <stop offset="94%" stopColor="#E6B22B" />
            <stop offset="100%" stopColor="#FFF5BE" />
          </radialGradient>

          {/* Secondary crisp metallic specular contour */}
          <linearGradient id="pureGoldBevel" x1="12%" y1="6%" x2="88%" y2="96%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="24%" stopColor="#FFE98A" stopOpacity="0.3" />
            <stop offset="58%" stopColor="#4F2C02" stopOpacity="0.38" />
            <stop offset="84%" stopColor="#FFE375" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
          </linearGradient>

          {/* Razor-sharp pure gold rim stroke */}
          <linearGradient id="pureGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="22%" stopColor="#FFF2A6" />
            <stop offset="50%" stopColor="#C88B0B" />
            <stop offset="78%" stopColor="#FFF8C8" />
            <stop offset="100%" stopColor="#946006" />
          </linearGradient>

          {/* Pure gold leaf gradient */}
          <linearGradient id="pureGoldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#FFE67C" />
            <stop offset="58%" stopColor="#D69912" />
            <stop offset="85%" stopColor="#7C4E04" />
            <stop offset="100%" stopColor="#FFE98A" />
          </linearGradient>

          {/* Baroque scroll pedestal gold */}
          <linearGradient id="pedestalGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFBE0" />
            <stop offset="30%" stopColor="#FFD966" />
            <stop offset="60%" stopColor="#B87E0F" />
            <stop offset="85%" stopColor="#FFF0A6" />
            <stop offset="100%" stopColor="#704504" />
          </linearGradient>

          {/* Subtle gold lens reflection for fused magnifying glass clue */}
          <radialGradient id="pureLensGlass" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.75)" />
            <stop offset="40%" stopColor="rgba(255,230,120,0.22)" />
            <stop offset="100%" stopColor="rgba(10,36,28,0.68)" />
          </radialGradient>
        </defs>

        {/* ===== SYMMETRICAL BAROQUE ACANTHUS PEDESTAL (LEFT & RIGHT FLOURISHES) ===== */}
        {/* Left acanthus wing */}
        <g>
          <path
            d="M126 154C102 154 88 136 86 116C84 98 94 84 103 87C109 89 107 98 101 98C96 98 95 92 99 90"
            stroke="url(#pedestalGold)"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M116 154C88 158 64 148 56 130C50 116 58 102 68 106C75 109 73 119 66 119"
            stroke="url(#pedestalGold)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M94 156C66 164 38 164 20 156C34 150 48 148 64 149"
            stroke="url(#pedestalGold)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M104 145C88 138 78 122 82 106C92 114 99 128 104 145Z"
            fill="url(#pedestalGold)"
            fillOpacity="0.72"
            stroke="#FFF8CC"
            strokeWidth="0.9"
          />
          <path
            d="M84 152C68 147 58 136 56 124C68 129 77 139 84 152Z"
            fill="url(#pedestalGold)"
            fillOpacity="0.65"
            stroke="#FFF8CC"
            strokeWidth="0.8"
          />
          <path
            d="M122 162C98 168 72 170 46 166"
            stroke="url(#pedestalGold)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="52" cy="144" r="2.4" fill="#FFFBE0" />
          <circle cx="80" cy="96" r="2.2" fill="#FFFBE0" />
        </g>

        {/* Right acanthus wing (mirrored around x = 160) */}
        <g transform="translate(320, 0) scale(-1, 1)">
          <path
            d="M126 154C102 154 88 136 86 116C84 98 94 84 103 87C109 89 107 98 101 98C96 98 95 92 99 90"
            stroke="url(#pedestalGold)"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M116 154C88 158 64 148 56 130C50 116 58 102 68 106C75 109 73 119 66 119"
            stroke="url(#pedestalGold)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M94 156C66 164 38 164 20 156C34 150 48 148 64 149"
            stroke="url(#pedestalGold)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M104 145C88 138 78 122 82 106C92 114 99 128 104 145Z"
            fill="url(#pedestalGold)"
            fillOpacity="0.72"
            stroke="#FFF8CC"
            strokeWidth="0.9"
          />
          <path
            d="M84 152C68 147 58 136 56 124C68 129 77 139 84 152Z"
            fill="url(#pedestalGold)"
            fillOpacity="0.65"
            stroke="#FFF8CC"
            strokeWidth="0.8"
          />
          <path
            d="M122 162C98 168 72 170 46 166"
            stroke="url(#pedestalGold)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="52" cy="144" r="2.4" fill="#FFFBE0" />
          <circle cx="80" cy="96" r="2.2" fill="#FFFBE0" />
        </g>

        {/* Center base crest jewel */}
        <path
          d="M134 162Q160 154 186 162"
          stroke="url(#pureGoldRim)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* ===== HEROIC CRISP 3D PURE-GOLD APPLE ===== */}
        {/* Sculpted Pure-Gold Stem */}
        <path
          d="M160 47C160 33 155 23 147 18"
          stroke="url(#pureGoldRim)"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <path
          d="M159 45C159 34 155 25 148 20"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />

        {/* Razor-Sharp Sculpted Pure-Gold Leaf */}
        <path
          d="M162 36C169 17 189 10 206 12C198 30 181 40 162 36Z"
          fill="url(#pureGoldLeaf)"
          stroke="url(#pureGoldRim)"
          strokeWidth="1.6"
        />
        {/* Crisp Leaf Midrib & Gleaming Specular Vein */}
        <path
          d="M166 34C178 24 191 18 202 14"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.92"
        />
        <path
          d="M174 28L181 20M182 24L191 18"
          stroke="#FFFBE0"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />

        {/* Sculpted Mirror-Chrome Solid Pure-Gold Apple Silhouette */}
        <path
          d="M160 51C144 41 118 42 107 62C95 85 102 123 123 144C135 156 148 159 160 151C172 159 185 156 197 144C218 123 225 85 213 62C202 42 176 41 160 51Z"
          fill="url(#pureGoldAppleBody)"
          stroke="url(#pureGoldRim)"
          strokeWidth="2.8"
        />
        {/* Glossy 3D metallic overlay for ultra-sharp depth */}
        <path
          d="M160 51C144 41 118 42 107 62C95 85 102 123 123 144C135 156 148 159 160 151C172 159 185 156 197 144C218 123 225 85 213 62C202 42 176 41 160 51Z"
          fill="url(#pureGoldBevel)"
          fillOpacity="0.46"
        />

        {/* Top Stem Dimple Shadow for realistic 3D apple crown */}
        <path
          d="M143 52C150 58 170 58 177 52"
          stroke="#593502"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        <path
          d="M146 53C152 57 168 57 174 53"
          stroke="#FFF6C4"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />

        {/* Razor-Sharp Curved Window Specular Reflection on Left Cheek */}
        <ellipse
          cx="127"
          cy="76"
          rx="10"
          ry="19"
          transform="rotate(24 127 76)"
          fill="#FFFFFF"
          fillOpacity="0.78"
        />
        <path
          d="M115 71C110 85 112 103 121 118"
          stroke="#FFFFFF"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeOpacity="0.95"
        />

        {/* Secondary Sharp Specular Highlight on Right Shoulder */}
        <ellipse
          cx="195"
          cy="76"
          rx="6"
          ry="12"
          transform="rotate(-20 195 76)"
          fill="#FFFBE0"
          fillOpacity="0.58"
        />

        {/* Crisp Bounced Pure-Gold Rim Light on Lower-Right Curve */}
        <path
          d="M207 104C204 121 195 135 180 144"
          stroke="#FFF8C8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeOpacity="0.92"
        />

        {/* Sleek Pure-Gold Magnifying Glass Medallion Accent Fused at Lower-Right */}
        <g transform="translate(174, 96)">
          <g transform="rotate(42 22 22)">
            <rect
              x="21"
              y="22"
              width="7"
              height="24"
              rx="3.5"
              fill="url(#pureGoldRim)"
              stroke="#593502"
              strokeWidth="0.9"
            />
          </g>
          <circle
            cx="14"
            cy="14"
            r="14"
            fill="url(#pureLensGlass)"
            stroke="url(#pureGoldRim)"
            strokeWidth="3.4"
          />
          <circle
            cx="14"
            cy="14"
            r="10.5"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeOpacity="0.85"
          />
          <text
            x="14"
            y="18.5"
            textAnchor="middle"
            fill="#FFFDF0"
            fontFamily="'Playfair Display', Georgia, serif"
            fontWeight="800"
            fontSize="12"
          >
            36
          </text>
          <path
            d="M7 10C9 6 13 5 17 6"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.9"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Silky Translucent Golden Smoke Ribbons Framing Left & Right Margins of the Flyer
 */
export function FlyerSilkSmokeWisps({ isLive }: { isLive: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden z-[5] transition-opacity duration-1000 ${
        isLive ? 'opacity-80' : 'opacity-20'
      }`}
    >
      {/* Left curling golden smoke wisp */}
      <svg
        viewBox="0 0 120 420"
        fill="none"
        className="absolute -left-5 top-8 h-[88%] w-24 sm:w-28 animate-smoke-left"
      >
        <defs>
          <linearGradient id="silkSmokeL" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE88A" stopOpacity="0" />
            <stop offset="25%" stopColor="#F5C84C" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#FFF5BE" stopOpacity="0.18" />
            <stop offset="82%" stopColor="#D4AF37" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M28 8C72 52 8 112 46 174C82 232 14 294 52 358C68 384 56 404 42 414"
          stroke="url(#silkSmokeL)"
          strokeWidth="22"
          strokeLinecap="round"
          style={{ filter: 'blur(9px)' }}
        />
        <path
          d="M16 34C56 76 18 134 52 192C76 234 22 288 46 346"
          stroke="url(#silkSmokeL)"
          strokeWidth="9"
          strokeLinecap="round"
          style={{ filter: 'blur(4px)' }}
        />
      </svg>

      {/* Right curling golden smoke wisp */}
      <svg
        viewBox="0 0 120 420"
        fill="none"
        className="absolute -right-5 top-8 h-[88%] w-24 sm:w-28 animate-smoke-right"
      >
        <defs>
          <linearGradient id="silkSmokeR" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE88A" stopOpacity="0" />
            <stop offset="28%" stopColor="#F5C84C" stopOpacity="0.3" />
            <stop offset="58%" stopColor="#FFF5BE" stopOpacity="0.16" />
            <stop offset="84%" stopColor="#D4AF37" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M92 14C48 58 112 118 74 180C38 238 106 298 68 362C54 386 64 404 78 414"
          stroke="url(#silkSmokeR)"
          strokeWidth="22"
          strokeLinecap="round"
          style={{ filter: 'blur(9px)' }}
        />
        <path
          d="M104 40C64 82 102 140 68 198C44 240 98 292 74 350"
          stroke="url(#silkSmokeR)"
          strokeWidth="9"
          strokeLinecap="round"
          style={{ filter: 'blur(4px)' }}
        />
      </svg>
    </div>
  );
}

export function TopScrollFlourish({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 30"
      fill="none"
      aria-hidden="true"
      className={`w-44 sm:w-52 h-auto mx-auto drop-shadow-[0_0_10px_rgba(255,216,84,0.65)] ${className}`}
    >
      <defs>
        <linearGradient id="scrollChrome" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B88318" />
          <stop offset="30%" stopColor="#FFF2B2" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FFE073" />
          <stop offset="100%" stopColor="#B88318" />
        </linearGradient>
      </defs>
      <path
        d="M110 15C104 6 95 4 91 10C88 15 94 21 101 18M110 15C116 6 125 4 129 10C132 15 126 21 119 18"
        stroke="url(#scrollChrome)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M91 18C76 23 64 12 46 16C32 19 20 18 6 18M129 18C144 23 156 12 174 16C188 19 200 18 214 18"
        stroke="url(#scrollChrome)"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <circle cx="110" cy="8" r="2.5" fill="#FFFFFF" />
      <path d="M110 1L112.5 6L110 11L107.5 6Z" fill="#FFF7C8" />
    </svg>
  );
}

export function DiamondGoldDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-2.5 w-full ${className}`}
    >
      <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#FFFFFF] via-[#FFE98A] to-[#D49B1B] shadow-[0_0_14px_rgba(255,222,94,1)] shrink-0" />
      <span className="h-[2px] flex-1 bg-gradient-to-r from-[#FFF6C8] via-[#F2C444] to-[#C88E16]/40 shadow-[0_0_8px_rgba(245,198,56,0.55)]" />
      <span className="w-1.5 h-1.5 rotate-45 bg-[#FFF0AA] shadow-[0_0_8px_rgba(255,214,72,0.9)] shrink-0" />
      <span className="w-3 h-3 rotate-45 bg-gradient-to-br from-[#FFFFFF] via-[#FFE47A] to-[#9E6B0A] border border-[#FFFBE0] shadow-[0_0_16px_rgba(255,210,64,0.95)] shrink-0" />
      <span className="w-1.5 h-1.5 rotate-45 bg-[#FFF0AA] shadow-[0_0_8px_rgba(255,214,72,0.9)] shrink-0" />
      <span className="h-[2px] flex-1 bg-gradient-to-l from-[#FFF6C8] via-[#F2C444] to-[#C88E16]/40 shadow-[0_0_8px_rgba(245,198,56,0.55)]" />
      <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#FFFFFF] via-[#FFE98A] to-[#D49B1B] shadow-[0_0_14px_rgba(255,222,94,1)] shrink-0" />
    </div>
  );
}

/**
 * Ultra-Glossy 3D Chrome-Gold Apple Jewel perched on the ivory ribbon seam (straight off the flyer!)
 */
export function GlossyGoldenApple({
  size = 50,
  className = '',
  showSparkles = true,
}: {
  size?: number;
  className?: string;
  showSparkles?: boolean;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Radiant bloom right behind the golden apple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-full blur-lg opacity-85"
        style={{
          background:
            'radial-gradient(circle, rgba(255,248,196,0.88) 0%, rgba(245,184,0,0.45) 48%, transparent 76%)',
        }}
      />

      {showSparkles && (
        <>
          <GoldStarburst
            size={Math.max(16, Math.round(size * 0.44))}
            className="absolute -left-2.5 top-1 z-20"
            delay="0.2s"
          />
          <GoldStarburst
            size={Math.max(18, Math.round(size * 0.5))}
            className="absolute -right-3 top-0.5 z-20"
            delay="1.5s"
          />
        </>
      )}

      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="relative z-10 animate-apple-glow"
      >
        <defs>
          <radialGradient id="seamAppleChrome" cx="32%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="16%" stopColor="#FFF9D6" />
            <stop offset="36%" stopColor="#FFD85C" />
            <stop offset="60%" stopColor="#C4860E" />
            <stop offset="80%" stopColor="#523003" />
            <stop offset="93%" stopColor="#E6B22B" />
            <stop offset="100%" stopColor="#FFF5BE" />
          </radialGradient>
          <linearGradient id="seamAppleRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#FFE685" />
            <stop offset="70%" stopColor="#99670A" />
            <stop offset="100%" stopColor="#FFF8D2" />
          </linearGradient>
        </defs>

        {/* Stem */}
        <path
          d="M32 19C32 13 34 8 38.5 5.5"
          stroke="url(#seamAppleRim)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Glossy Leaf */}
        <path
          d="M33 13C40 6 47 7 49.5 11.5C45 16.5 38.5 17 33 13Z"
          fill="url(#seamAppleChrome)"
          stroke="#FFFBE0"
          strokeWidth="1"
        />
        <path
          d="M36 12C40 9.5 44 9.5 46.5 11"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Sculpted Chrome-Gold Apple Body */}
        <path
          d="M32 21C26 16.5 15.5 18 12.5 26C8.5 35.5 12 49.5 20 56.5C24 59.5 28 60.5 32 57.5C36 60.5 40 59.5 44 56.5C52 49.5 55.5 35.5 51.5 26C48.5 18 38 16.5 32 21Z"
          fill="url(#seamAppleChrome)"
          stroke="url(#seamAppleRim)"
          strokeWidth="1.5"
        />

        {/* Upper-left pure-white glossy specular reflection */}
        <ellipse
          cx="22"
          cy="30"
          rx="4.2"
          ry="7.5"
          transform="rotate(24 22 30)"
          fill="#FFFFFF"
          fillOpacity="0.86"
        />
        <path
          d="M17 29C15 35 16 42 19.5 47"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.92"
        />

        {/* Secondary glossy highlight on right shoulder */}
        <ellipse
          cx="43.5"
          cy="30"
          rx="2.6"
          ry="4.8"
          transform="rotate(-18 43.5 30)"
          fill="#FFF9D6"
          fillOpacity="0.65"
        />

        {/* Bright bounced gold rim light on lower-right curve */}
        <path
          d="M48 41C47 47 44 51.5 39.5 54.5"
          stroke="#FFF7CC"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
      </svg>
    </div>
  );
}

/**
 * Shiny Chrome-Gold Vintage Magnifying Glass Ornament angled along the ivory seam
 */
export function VintageMagnifierOrnament({
  className = '',
}: {
  className?: string;
}) {
  return (
    <div className={`relative inline-block ${className}`}>
      <GoldStarburst
        size={22}
        className="absolute top-0 right-1 z-20"
        delay="0.9s"
      />
      <svg
        width="58"
        height="86"
        viewBox="0 0 64 96"
        fill="none"
        aria-hidden="true"
        className="drop-shadow-[0_0_12px_rgba(255,214,82,0.55)] drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
      >
        <defs>
          <linearGradient id="magRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="22%" stopColor="#FFE88A" />
            <stop offset="50%" stopColor="#C48812" />
            <stop offset="76%" stopColor="#FFF6C8" />
            <stop offset="100%" stopColor="#633D05" />
          </linearGradient>
          <linearGradient id="magHandle" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5C3804" />
            <stop offset="32%" stopColor="#FFE88A" />
            <stop offset="52%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#B87E0F" />
            <stop offset="100%" stopColor="#422603" />
          </linearGradient>
          <radialGradient id="magGlass" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.88)" />
            <stop offset="45%" stopColor="rgba(255,244,205,0.28)" />
            <stop offset="100%" stopColor="rgba(13,43,34,0.22)" />
          </radialGradient>
        </defs>
        <g transform="rotate(18 32 48)">
          <circle
            cx="32"
            cy="26"
            r="20"
            fill="url(#magGlass)"
            stroke="url(#magRim)"
            strokeWidth="4.6"
          />
          <circle
            cx="32"
            cy="26"
            r="15.5"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity="0.92"
          />
          <path
            d="M20 21C22.5 14.5 28 11.5 34.5 12.5"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeOpacity="0.92"
          />
          <rect x="28" y="46" width="8" height="7" rx="2" fill="url(#magRim)" />
          <rect
            x="27"
            y="52"
            width="10"
            height="34"
            rx="5"
            fill="url(#magHandle)"
            stroke="#FFF2B8"
            strokeWidth="0.9"
          />
          <line x1="27" y1="60" x2="37" y2="60" stroke="#593B08" strokeWidth="1.3" />
          <line x1="27" y1="78" x2="37" y2="78" stroke="#593B08" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Pure Inline SVG Character Emblems (Zero External Icon Libraries)
 */
export function SuspectEmblem({
  emblem,
  className = 'w-6 h-6',
}: {
  emblem: CharacterRole['emblem'];
  className?: string;
}) {
  const base = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (emblem) {
    case 'gavel':
      return (
        <svg {...base}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 13h18" />
        </svg>
      );
    case 'ledger':
      return (
        <svg {...base}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <path d="M9 7h7M9 11h7" />
        </svg>
      );
    case 'crest':
      return (
        <svg {...base}>
          <path d="M3 17l2-9 5 4 2-6 2 6 5-4 2 9H3z" />
          <path d="M4 20h16" />
        </svg>
      );
    case 'keys':
      return (
        <svg {...base}>
          <circle cx="8" cy="15" r="4" />
          <path d="M11 12l9-9M16 7l3 3M18 5l2 2" />
        </svg>
      );
    case 'mask':
      return (
        <svg {...base}>
          <path d="M4 6c4-2 12-2 16 0v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" />
          <path d="M9 10h.01M15 10h.01M9 15c1.5 1.2 4.5 1.2 6 0" />
        </svg>
      );
    case 'whistle':
      return (
        <svg {...base}>
          <circle cx="12" cy="8" r="5" />
          <path d="M8.5 12.5L7 21l5-2.5L17 21l-1.5-8.5" />
        </svg>
      );
    case 'flask':
      return (
        <svg {...base}>
          <path d="M9 3h6M10 3v5.5L5 18a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 18l-5-9.5V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case 'ribbon':
      return (
        <svg {...base}>
          <path d="M12 3l2.2 4.8L19 9l-3.6 3.5.9 5-4.3-2.4L7.7 17.5l.9-5L5 9l4.8-1.2L12 3z" />
        </svg>
      );
    case 'cloche':
      return (
        <svg {...base}>
          <path d="M4 17h16M6 17a6 6 0 0 1 12 0M12 11V8M10 8h4M3 20h18" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" />
        </svg>
      );
    case 'camera':
      return (
        <svg {...base}>
          <path d="M4 8h3l2-3h6l2 3h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
          <circle cx="12" cy="14" r="3.5" />
        </svg>
      );
    case 'diamond':
      return (
        <svg {...base}>
          <polygon points="6,4 18,4 22,10 12,21 2,10" />
          <path d="M2 10h20M12 4l-3 6 3 11 3-11-3-6" />
        </svg>
      );
    case 'trophy':
      return (
        <svg {...base}>
          <path d="M7 4h10v6a5 5 0 0 1-10 0V4z" />
          <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
          <path d="M12 15v5M8 20h8" />
        </svg>
      );
    case 'caduceus':
      return (
        <svg {...base}>
          <path d="M12 4v16M4 12h16" />
          <rect x="4" y="4" width="16" height="16" rx="4" />
        </svg>
      );
    case 'lantern':
      return (
        <svg {...base}>
          <path d="M8 7h8l1 10H7L8 7z" />
          <path d="M9 7V5a3 3 0 0 1 6 0v2M6 17h12M9 20h6" />
        </svg>
      );
    case 'magnifier':
    default:
      return (
        <svg {...base}>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5L21 21" />
        </svg>
      );
  }
}

/* Lightweight inline UI icons (zero external packages) */
export function UiIcon({
  name,
  className = 'w-4 h-4',
}: {
  name:
    | 'arrowRight'
    | 'arrowDown'
    | 'chevronLeft'
    | 'chevronRight'
    | 'flip'
    | 'lock'
    | 'unlock'
    | 'check'
    | 'close'
    | 'mapPin'
    | 'shirt'
    | 'calendar'
    | 'key'
    | 'download'
    | 'upload'
    | 'copy'
    | 'printer'
    | 'trash'
    | 'userPlus'
    | 'external';
  className?: string;
}) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (name) {
    case 'arrowRight':
      return (
        <svg {...props}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case 'arrowDown':
      return (
        <svg {...props}>
          <path d="M12 5v14M6 13l6 6 6-6" />
        </svg>
      );
    case 'chevronLeft':
      return (
        <svg {...props}>
          <path d="M15 18l-6-6 6-6" />
        </svg>
      );
    case 'chevronRight':
      return (
        <svg {...props}>
          <path d="M9 18l6-6-6-6" />
        </svg>
      );
    case 'flip':
      return (
        <svg {...props}>
          <path d="M21 12a9 9 0 1 1-2.64-6.36L21 8" />
          <path d="M21 3v5h-5" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...props}>
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      );
    case 'unlock':
      return (
        <svg {...props}>
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 7.4-2" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <path d="M20 6L9 17l-5-5" />
        </svg>
      );
    case 'close':
      return (
        <svg {...props}>
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      );
    case 'mapPin':
      return (
        <svg {...props}>
          <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case 'shirt':
      return (
        <svg {...props}>
          <path d="M7 4l5 3 5-3 4 3-2 4-2-1v10H7V10l-2 1-2-4 4-3z" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      );
    case 'key':
      return (
        <svg {...props}>
          <circle cx="8" cy="15" r="4" />
          <path d="M11 12l9-9M16 7l3 3" />
        </svg>
      );
    case 'download':
      return (
        <svg {...props}>
          <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
        </svg>
      );
    case 'upload':
      return (
        <svg {...props}>
          <path d="M12 15V3M7 8l5-5 5 5M4 20h16" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...props}>
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      );
    case 'printer':
      return (
        <svg {...props}>
          <path d="M6 9V3h12v6" />
          <rect x="4" y="9" width="16" height="8" rx="2" />
          <path d="M6 14h12v7H6z" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...props}>
          <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
        </svg>
      );
    case 'userPlus':
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="4" />
          <path d="M2 20a7 7 0 0 1 14 0M19 8v6M16 11h6" />
        </svg>
      );
    case 'external':
    default:
      return (
        <svg {...props}>
          <path d="M14 4h6v6M10 14L20 4M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
        </svg>
      );
  }
}
