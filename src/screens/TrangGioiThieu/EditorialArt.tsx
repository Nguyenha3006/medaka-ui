/**
 * Editorial monochrome ink & Japanese seigaiha wave vector art
 * Styled in Sumire-iro / Fuji-iro purple (#3d2e6b, #6850a8, #8b81c3, #c8bdf0, #ebe6f8)
 */

export function SeigaihaBackdrop({
  id = "seigaiha-purple",
  stroke = "#8b81c3",
  opacity = 0.22,
  className = "",
}: {
  id?: string;
  stroke?: string;
  opacity?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={id}
          x="0"
          y="0"
          width="60"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke={stroke} strokeWidth="1.2" opacity={opacity}>
            <circle cx="30" cy="30" r="28" />
            <circle cx="30" cy="30" r="21" />
            <circle cx="30" cy="30" r="14" />
            <circle cx="30" cy="30" r="7" />
            <circle cx="0" cy="15" r="28" />
            <circle cx="0" cy="15" r="21" />
            <circle cx="0" cy="15" r="14" />
            <circle cx="0" cy="15" r="7" />
            <circle cx="60" cy="15" r="28" />
            <circle cx="60" cy="15" r="21" />
            <circle cx="60" cy="15" r="14" />
            <circle cx="60" cy="15" r="7" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Editorial ink-line Medaka fish (evoking the hand-inked whale motifs in the user's reference)
 */
export function MedakaLineArt({
  width = 180,
  color = "#3d2e6b",
  fillAccent = "#ebe6f8",
  flip = false,
  className = "",
}: {
  width?: number;
  color?: string;
  fillAccent?: string;
  flip?: boolean;
  className?: string;
}) {
  const height = Math.round(width * 0.6);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 220 132"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* Delicate bubbles & ripple */}
      <circle cx="182" cy="24" r="6" stroke={color} strokeWidth="1.6" fill="#FFFFFF" />
      <circle cx="198" cy="38" r="3.5" stroke={color} strokeWidth="1.5" fill={fillAccent} />
      <circle cx="171" cy="12" r="2.5" fill="#8b81c3" />
      <path
        d="M16 98C36 109 62 111 86 104"
        stroke="#8b81c3"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M126 112C146 116 168 113 184 104"
        stroke="#c8bdf0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Sweeping ribbon tail fin */}
      <path
        d="M72 68C52 46 28 32 16 40C8 46 18 62 28 68C18 74 8 90 16 96C28 104 52 90 72 68Z"
        fill={fillAccent}
        stroke={color}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Fine ink hatching lines in tail */}
      <path d="M26 48C41 53 56 60 66 66" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
      <path d="M24 68H63" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
      <path d="M26 88C41 83 56 76 66 70" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />

      {/* Top dorsal fin */}
      <path
        d="M102 42C108 22 132 18 144 38"
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M114 39C118 30 126 28 132 37" stroke={color} strokeWidth="1.15" strokeLinecap="round" opacity="0.6" />

      {/* Lower pelvic fin */}
      <path
        d="M108 93C111 108 126 112 136 96"
        fill={fillAccent}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Main body curve */}
      <path
        d="M68 68C80 39 116 32 152 40C178 46 192 58 192 68C192 78 178 90 152 96C116 104 80 97 68 68Z"
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Sumire-iro dorsal wash band */}
      <path
        d="M84 55C108 40 144 39 174 50C156 54 114 55 84 55Z"
        fill={fillAccent}
      />
      {/* Fine gill arc */}
      <path
        d="M148 52C142 61 142 75 148 84"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Subtle scale arcs */}
      <path d="M110 60C114 63 114 69 110 72" stroke="#8b81c3" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M122 62C126 65 126 71 122 74" stroke="#8b81c3" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M98 63C101 65 101 70 98 72" stroke="#8b81c3" strokeWidth="1.2" strokeLinecap="round" />

      {/* Side fin */}
      <path
        d="M134 73C121 76 113 88 124 94C133 98 142 88 144 76"
        fill={fillAccent}
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Crisp anime-minimal eye */}
      <circle cx="164" cy="63" r="8" fill={color} />
      <circle cx="166.8" cy="60.2" r="2.8" fill="#FFFFFF" />
      <circle cx="161.2" cy="66.2" r="1.1" fill="#FFFFFF" />
      {/* Gentle blush stroke */}
      <ellipse cx="158" cy="75" rx="6.5" ry="3.2" fill="#e892a7" opacity="0.55" />
      {/* Calm smile */}
      <path d="M180 71C183 73.5 186.5 73 188.5 70.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Circular Medaka Ink Silhouette (for stamp / spotlight accent)
 */
export function MedakaInkWhaleStyle({
  size = 110,
  color = "#3d2e6b",
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 140 100"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Floating water droplets */}
      <circle cx="96" cy="14" r="5" fill={color} />
      <circle cx="114" cy="22" r="3" fill="#8b81c3" />
      <circle cx="82" cy="22" r="2.5" fill="#c8bdf0" />
      <circle cx="122" cy="10" r="2" fill={color} />

      {/* Solid deep Sumire-indigo curved Medaka leaping */}
      <path
        d="M28 62C38 42 64 36 86 48C104 58 112 72 110 82C96 86 78 82 62 72C50 64 38 64 28 62Z"
        fill={color}
      />
      {/* Tail fork */}
      <path
        d="M32 61C20 52 14 40 20 38C25 36 33 44 38 52C38 43 44 35 49 38C53 41 48 53 38 62"
        fill={color}
      />
      {/* Crisp white belly lines */}
      <path d="M58 66C70 74 86 79 102 77" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M68 62C78 68 90 72 103 71" stroke="#c8bdf0" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="94" cy="60" r="2.6" fill="#FFFFFF" />
      <path d="M84 48C86 40 94 36 98 44" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Rotating Circular Japanese Text Stamp (inspired by Screenshot 2 "RESERVE" badge)
 */
export function CircularTextStamp({
  size = 116,
  text = "MEDAKA • めだか • XÉT DUYỆT MINH BẠCH • ",
  color = "#6850a8",
}: {
  size?: number;
  text?: string;
  color?: string;
}) {
  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0 select-none"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full medaka-spin-slow"
        fill="none"
      >
        <defs>
          <path
            id="medaka-stamp-ring"
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill={color}
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="1.8"
          className="uppercase"
        >
          <textPath href="#medaka-stamp-ring" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-11 h-11 rounded-full bg-[#f2eefb] border border-[#c8bdf0] flex items-center justify-center">
          <span className="text-[11px] font-semibold tracking-wider text-[#4a357f]">
            めだか
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Graceful curved SVG text hugging the bottom arc of the Hero organic window
 */
export function HeroCurvedTagline({ text }: { text: string }) {
  return (
    <svg
      viewBox="0 0 560 110"
      className="w-full h-auto pointer-events-none select-none"
      aria-hidden="true"
    >
      <defs>
        <path
          id="medaka-hero-arc"
          d="M 24,20 C 145,104 415,104 536,18"
          fill="none"
        />
      </defs>
      <text
        fill="#3d2e6b"
        fontSize="18"
        fontWeight="600"
        letterSpacing="2.2"
      >
        <textPath href="#medaka-hero-arc" startOffset="50%" textAnchor="middle">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

/**
 * Layered flowing purple wave transition (light lavender -> soft Fuji -> deep Sumire)
 */
export function WaveBandTop({
  bgTop = "#ffffff",
  fillBack = "#dfd8f5",
  fillFront = "#ebe6f8",
}: {
  bgTop?: string;
  fillBack?: string;
  fillFront?: string;
}) {
  return (
    <div className="w-full overflow-hidden leading-none" style={{ backgroundColor: bgTop }}>
      <svg
        viewBox="0 0 1440 120"
        className="w-full h-14 sm:h-20 md:h-24 block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,48 C240,108 480,4 720,52 C960,100 1200,22 1440,62 L1440,120 L0,120 Z"
          fill={fillBack}
        />
        <path
          d="M0,74 C220,30 480,118 760,68 C1040,18 1260,92 1440,56 L1440,120 L0,120 Z"
          fill={fillFront}
        />
      </svg>
    </div>
  );
}

/**
 * Deep Sumire-indigo underwater wave divider with minimalist water-fern silhouettes
 * (echoing Screenshot 2's deep ocean band)
 */
export function DeepPurpleWaveDivider({
  ctaLabel,
  onCtaClick,
}: {
  ctaLabel: string;
  onCtaClick: () => void;
}) {
  return (
    <div className="relative w-full overflow-hidden bg-[#ebe6f8]">
      <svg
        viewBox="0 0 1440 190"
        className="w-full h-36 sm:h-44 block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Underwater fern/reed silhouettes left & right */}
        <g stroke="#5e469c" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55">
          <path d="M90,150 Q80,95 62,64" />
          <path d="M78,105 L54,88" />
          <path d="M82,126 L104,104" />
          <path d="M134,158 Q138,108 156,78" />
          <path d="M142,118 L120,100" />
          <path d="M1348,150 Q1358,92 1378,60" />
          <path d="M1360,104 L1388,88" />
          <path d="M1354,126 L1328,106" />
          <path d="M1288,162 Q1284,114 1266,84" />
        </g>

        {/* Back wave */}
        <path
          d="M0,74 C220,18 430,118 690,72 C950,26 1190,116 1440,58 L1440,190 L0,190 Z"
          fill="#6850a8"
        />
        {/* Deep front wave */}
        <path
          d="M0,110 C260,152 520,56 790,102 C1060,148 1260,76 1440,112 L1440,190 L0,190 Z"
          fill="#3d2e6b"
        />
      </svg>

      <div className="absolute inset-x-0 bottom-5 sm:bottom-6 flex justify-center px-4">
        <button
          type="button"
          onClick={onCtaClick}
          className="h-10 px-7 rounded-full border border-white/80 bg-[#3d2e6b]/90 text-white text-[13.5px] font-medium hover:bg-white hover:text-[#3d2e6b] transition-colors cursor-pointer whitespace-nowrap"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}

/**
 * Hand-drawn-style circular "ABOUT" stamp (echoing Screenshot 1)
 */
export function AboutSealStamp({
  label = "ABOUT",
  sub = "MEDAKA",
}: {
  label?: string;
  sub?: string;
}) {
  return (
    <div
      className="relative w-24 h-24 rounded-full border-2 border-[#3d2e6b] bg-white flex flex-col items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <div className="w-20 h-20 rounded-full border border-dashed border-[#8b81c3] flex flex-col items-center justify-center">
        <span className="text-[9.5px] font-semibold tracking-[0.2em] text-[#8b81c3]">
          {sub}
        </span>
        <span className="text-[14px] font-bold tracking-[0.14em] text-[#3d2e6b] mt-0.5">
          {label}
        </span>
      </div>
    </div>
  );
}

/**
 * Tiny sleek swimming silhouette Medaka for kinetic depth bands
 */
export function MedakaSwimSilhouette({
  width = 48,
  color = "#e8e1fb",
  flip = false,
  className = "",
}: {
  width?: number;
  color?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={width}
      height={Math.round(width * 0.42)}
      viewBox="0 0 60 25"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M16 12.5C10 6 4 4 2 6C0.5 7.5 4 11 5.5 12.5C4 14 0.5 17.5 2 19C4 21 10 19 16 12.5Z"
        fill={color}
      />
      <path
        d="M14 12.5C20 4 38 3 52 8.5C56 10 58 11.4 58 12.5C58 13.6 56 15 52 16.5C38 22 20 21 14 12.5Z"
        fill={color}
      />
      <circle cx="48" cy="10.8" r="1.4" fill="#3d2e6b" opacity="0.65" />
    </svg>
  );
}
