import { motion } from "framer-motion";

interface PurpleFishProps {
  size?: number;
  className?: string;
  flip?: boolean;
  tint?: "violet" | "lavender" | "lilac" | "fuji";
}

const FISH_TINTS = {
  violet: { body: "#b97cf6", shade: "#a35ee8", fin: "#c996fa", scale: "#ebd4ff" },
  lavender: { body: "#a78bfa", shade: "#8b6ee6", fin: "#c4b5fd", scale: "#e4dcff" },
  lilac: { body: "#c49bf5", shade: "#aa7ee8", fin: "#d9bcfb", scale: "#f0e3ff" },
  fuji: { body: "#8b81c3", shade: "#6f64ad", fin: "#b2a8e2", scale: "#dfd9f5" },
} as const;

/**
 * Cute chubby purple fish sticker inspired by user's attached fish reference
 */
export function PurpleFishIcon({
  size = 44,
  className = "",
  flip = false,
  tint = "violet",
}: PurpleFishProps) {
  const c = FISH_TINTS[tint];
  return (
    <svg
      width={size}
      height={Math.round(size * 0.82)}
      viewBox="0 0 88 72"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* White sticker halo */}
      <g stroke="#ffffff" strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round" opacity="0.88">
        <path d="M20 36C12 25 5 21 5 30C5 34 7 36 8.5 36C7 36 5 38 5 42C5 51 12 47 20 36Z" fill="#ffffff" />
        <path d="M33 17C38 4 57 4 63 18" fill="#ffffff" />
        <ellipse cx="50" cy="36" rx="30" ry="22" fill="#ffffff" />
      </g>

      {/* Heart-shaped tail fin */}
      <path
        d="M21 36C12.5 23.5 5 20.5 5.2 29.8C5.4 33.4 7.8 35.1 9.5 36C7.8 36.9 5.4 38.6 5.2 42.2C5 51.5 12.5 48.5 21 36Z"
        fill={c.fin}
        stroke="#221d33"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Top dorsal fin */}
      <path
        d="M32 18.5C37 4.5 57.5 4.8 63 19.5"
        fill={c.fin}
        stroke="#221d33"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom pelvic fins */}
      <path
        d="M36 54C37.5 65.5 49 66.5 52 55.5"
        fill={c.fin}
        stroke="#221d33"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 56C54 64.5 63.5 63.5 64 53"
        fill={c.shade}
        stroke="#221d33"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Plump oval body */}
      <ellipse
        cx="50"
        cy="36"
        rx="29.5"
        ry="21.5"
        fill={c.body}
        stroke="#221d33"
        strokeWidth="3.4"
      />
      {/* Soft belly highlight */}
      <path
        d="M26 42C36 52 60 54 74 44C68 53 45 58 29 48Z"
        fill={c.shade}
        opacity="0.32"
      />
      {/* Glossy top sheen */}
      <ellipse cx="46" cy="21.5" rx="14" ry="3.8" fill="#ffffff" opacity="0.38" />

      {/* Scalloped scales */}
      <path
        d="M31 24C34.5 24 35.5 28.2 32.5 29.8C36 31.2 36 36.2 32.5 37.8C36 39.2 35.8 44.2 32 45.6"
        stroke={c.scale}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M42.5 21.5C46 21.5 47 26.2 44 28C47.8 29.5 47.8 35.2 44 37C47.8 38.6 47.5 44.2 43.8 46.2C46.5 47.2 46.2 50.2 44 51.2"
        stroke={c.scale}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M54.5 21.5C58 22 58.6 26.8 55.5 28.8C59.2 30.8 59.2 36.5 55.5 38.5C59 40.5 58.8 45.8 55.2 48"
        stroke={c.scale}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Rosy cheek */}
      <ellipse cx="66" cy="41.5" rx="3.8" ry="2.1" fill="#f7a8be" opacity="0.72" />
      {/* Round eye + sparkle */}
      <ellipse cx="68.5" cy="33.5" rx="3.2" ry="4" fill="#221d33" />
      <circle cx="69.6" cy="32" r="1.15" fill="#ffffff" />
      {/* Happy smile */}
      <path
        d="M67 44.8C71 46.4 74.8 45.6 77.6 43.2"
        stroke="#221d33"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface JellyfishProps {
  size?: number;
  className?: string;
  showBubble?: boolean;
  showExclaims?: boolean;
  variant?: "sumire" | "aqua" | "soft";
}

const JELLY_VARIANTS = {
  sumire: { dome: "#b685f7", shade: "#935be0", stroke: "#6d2f99", halo: "#9be5ea", tentacle: "#b987f5" },
  aqua: { dome: "#a78bfa", shade: "#7c5cd6", stroke: "#4a357f", halo: "#b8ede8", tentacle: "#c0a6fb" },
  soft: { dome: "#c8adf8", shade: "#a882ee", stroke: "#5c3f99", halo: "#d4f2f4", tentacle: "#d3bdfb" },
} as const;

/**
 * Cute kawaii purple jellyfish inspired by user's attached jellyfish reference
 */
export function JellyfishIcon({
  size = 56,
  className = "",
  showBubble = true,
  showExclaims = false,
  variant = "sumire",
}: JellyfishProps) {
  const c = JELLY_VARIANTS[variant];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 110 110"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Optional soft aqua bubble halo behind jellyfish */}
      {showBubble && (
        <circle cx="55" cy="52" r="35" fill={c.halo} opacity="0.72" />
      )}
      {showBubble && (
        <>
          <circle cx="19" cy="68" r="7" fill="#d8f0ff" stroke="#7c63c4" strokeWidth="2" />
          <circle cx="17" cy="66" r="2" fill="#ffffff" />
          <circle cx="23" cy="58" r="4" fill="#d8f0ff" stroke="#7c63c4" strokeWidth="1.6" />
          <circle cx="91" cy="36" r="6" fill="#d8f0ff" stroke="#7c63c4" strokeWidth="1.8" />
          <circle cx="89.5" cy="34.5" r="1.8" fill="#ffffff" />
          <circle cx="95" cy="46" r="3.6" fill="#d8f0ff" stroke="#7c63c4" strokeWidth="1.5" />
        </>
      )}

      {/* Optional playful exclamation marks */}
      {showExclaims && (
        <g fill="#7c2f99">
          <rect x="20" y="26" width="4" height="12" rx="2" transform="rotate(-18 20 26)" />
          <circle cx="25.5" cy="42" r="2.2" />
          <rect x="82" y="54" width="4" height="12" rx="2" transform="rotate(14 82 54)" />
          <circle cx="81" cy="70.5" r="2.2" />
        </g>
      )}

      {/* Wavy tentacles with gentle animation class */}
      <g className="medaka-tentacle-sway" stroke={c.stroke} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M39 58C36 66 39 74 44 82C46 85.5 41 87.5 39 84C35 77 32 67 35 58"
          fill={c.tentacle}
        />
        <path
          d="M49 60C46 69 51 77 50 86C49.5 89.5 44.5 88.5 44.5 84.5C45 77 41 69 44 60"
          fill={c.tentacle}
        />
        <path
          d="M60 60C58 68 65 76 62 84C61 87.5 56 86.5 56 82.5C57.5 76 52.5 68 55 60"
          fill={c.tentacle}
        />
        <path
          d="M70 57C73 66 71 75 67 82C65 85.5 69.5 87 72 83.5C76.5 76.5 78 66 74.5 56"
          fill={c.tentacle}
        />
      </g>

      {/* Glossy jelly dome */}
      <path
        d="M27 52C27 31 40 22 55 22C70 22 83 31 83 52C83 60 70 63.5 55 63.5C40 63.5 27 60 27 52Z"
        fill={c.dome}
        stroke={c.stroke}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Lower translucent rim */}
      <path
        d="M30 51C36 58.5 74 58.5 80 51C79.5 59 69 62 55 62C41 62 30.5 59 30 51Z"
        fill={c.shade}
        opacity="0.38"
      />
      {/* Glossy dome sheen */}
      <path
        d="M38 35C41 29.5 47 27.5 53 27.5"
        stroke="#ffffff"
        strokeWidth="4.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <circle cx="34.5" cy="40.5" r="2.1" fill="#ffffff" opacity="0.6" />

      {/* Cute sleepy-happy face */}
      <ellipse cx="44" cy="49" rx="3.8" ry="2.2" fill="#f9c2d0" opacity="0.92" />
      <ellipse cx="66" cy="49" rx="3.8" ry="2.2" fill="#f9c2d0" opacity="0.92" />
      <path d="M43 44.5C44.5 43.2 46.5 43.2 48 44.6" stroke={c.stroke} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M62 44.6C63.5 43.2 65.5 43.2 67 44.5" stroke={c.stroke} strokeWidth="2.8" strokeLinecap="round" />
      {/* Tiny :3 cat smile */}
      <path
        d="M49.5 48.8C50.5 51.8 53.5 52 55 49.5C56.5 52 59.5 51.8 60.5 48.8"
        stroke={c.stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Đàn cá tím bơi theo đội hình mềm mại (một đàn cá)
 */
export function FishSchool({
  className = "",
  density = "normal",
  flip = false,
  scale = 1,
}: {
  className?: string;
  density?: "compact" | "normal" | "rich";
  flip?: boolean;
  scale?: number;
}) {
  const fishList: {
    size: number;
    x: number;
    y: number;
    tint: "violet" | "lavender" | "lilac" | "fuji";
    delay: number;
    dur: number;
  }[] =
    density === "compact"
      ? [
          { size: 42, x: 0, y: 8, tint: "violet", delay: 0, dur: 3.4 },
          { size: 30, x: 40, y: 0, tint: "lavender", delay: 0.4, dur: 3.8 },
          { size: 26, x: 34, y: 26, tint: "lilac", delay: 0.8, dur: 3.1 },
          { size: 22, x: 66, y: 14, tint: "fuji", delay: 0.2, dur: 4.1 },
        ]
      : density === "rich"
      ? [
          { size: 54, x: 0, y: 26, tint: "violet", delay: 0, dur: 3.6 },
          { size: 40, x: 54, y: 6, tint: "lavender", delay: 0.35, dur: 4.0 },
          { size: 36, x: 50, y: 48, tint: "lilac", delay: 0.7, dur: 3.4 },
          { size: 32, x: 96, y: 24, tint: "fuji", delay: 0.2, dur: 4.3 },
          { size: 28, x: 102, y: 58, tint: "violet", delay: 0.9, dur: 3.8 },
          { size: 24, x: 132, y: 10, tint: "lavender", delay: 0.55, dur: 3.2 },
          { size: 22, x: 138, y: 40, tint: "lilac", delay: 1.1, dur: 4.5 },
        ]
      : [
          { size: 48, x: 0, y: 18, tint: "violet", delay: 0, dur: 3.5 },
          { size: 36, x: 48, y: 2, tint: "lavender", delay: 0.4, dur: 3.9 },
          { size: 32, x: 46, y: 36, tint: "lilac", delay: 0.75, dur: 3.2 },
          { size: 28, x: 86, y: 18, tint: "fuji", delay: 0.2, dur: 4.2 },
          { size: 24, x: 112, y: 38, tint: "violet", delay: 0.9, dur: 3.7 },
        ];

  const width = density === "compact" ? 96 : density === "rich" ? 172 : 144;
  const height = density === "compact" ? 54 : density === "rich" ? 88 : 68;

  return (
    <div
      aria-hidden="true"
      className={`relative pointer-events-none select-none ${className}`}
      style={{
        width: Math.round(width * scale),
        height: Math.round(height * scale),
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    >
      {fishList.map((f, idx) => (
        <motion.div
          key={idx}
          animate={{ y: [0, -7, 0], rotate: [-3, 3, -3] }}
          transition={{
            duration: f.dur,
            delay: f.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute"
          style={{
            left: Math.round(f.x * scale),
            top: Math.round(f.y * scale),
          }}
        >
          <PurpleFishIcon size={Math.round(f.size * scale)} tint={f.tint} />
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Đàn sứa kawaii tím bồng bềnh cùng bong bóng nước (một đàn sứa)
 */
export function JellyfishSchool({
  className = "",
  density = "normal",
  scale = 1,
}: {
  className?: string;
  density?: "compact" | "normal" | "rich";
  scale?: number;
}) {
  const jellies: {
    size: number;
    x: number;
    y: number;
    variant: "sumire" | "aqua" | "soft";
    showBubble: boolean;
    showExclaims?: boolean;
    delay: number;
    dur: number;
  }[] =
    density === "compact"
      ? [
          { size: 52, x: 0, y: 8, variant: "sumire", showBubble: true, showExclaims: false, delay: 0, dur: 4.4 },
          { size: 36, x: 46, y: 26, variant: "aqua", showBubble: false, delay: 0.7, dur: 3.9 },
          { size: 32, x: 64, y: 0, variant: "soft", showBubble: false, delay: 1.2, dur: 4.8 },
        ]
      : density === "rich"
      ? [
          { size: 68, x: 10, y: 18, variant: "sumire", showBubble: true, showExclaims: true, delay: 0, dur: 4.6 },
          { size: 48, x: 76, y: 0, variant: "aqua", showBubble: false, delay: 0.6, dur: 4.1 },
          { size: 44, x: 84, y: 50, variant: "soft", showBubble: true, delay: 1.1, dur: 5.0 },
          { size: 36, x: 130, y: 22, variant: "sumire", showBubble: false, delay: 0.35, dur: 3.8 },
          { size: 34, x: 0, y: 74, variant: "aqua", showBubble: false, delay: 1.5, dur: 4.4 },
        ]
      : [
          { size: 62, x: 0, y: 14, variant: "sumire", showBubble: true, showExclaims: true, delay: 0, dur: 4.5 },
          { size: 44, x: 58, y: 0, variant: "aqua", showBubble: false, delay: 0.6, dur: 4.0 },
          { size: 38, x: 70, y: 40, variant: "soft", showBubble: false, delay: 1.1, dur: 4.8 },
          { size: 32, x: 108, y: 16, variant: "sumire", showBubble: false, delay: 0.3, dur: 3.9 },
        ];

  const width = density === "compact" ? 104 : density === "rich" ? 176 : 148;
  const height = density === "compact" ? 72 : density === "rich" ? 116 : 86;

  return (
    <div
      aria-hidden="true"
      className={`relative pointer-events-none select-none ${className}`}
      style={{
        width: Math.round(width * scale),
        height: Math.round(height * scale),
      }}
    >
      {jellies.map((j, idx) => (
        <motion.div
          key={idx}
          animate={{ y: [0, -10, 0], scaleY: [1, 0.94, 1.04, 1] }}
          transition={{
            duration: j.dur,
            delay: j.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute"
          style={{
            left: Math.round(j.x * scale),
            top: Math.round(j.y * scale),
          }}
        >
          <JellyfishIcon
            size={Math.round(j.size * scale)}
            variant={j.variant}
            showBubble={j.showBubble}
            showExclaims={j.showExclaims}
          />
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Overlapping tilted elliptical orbital rings inspired by the user's
 * 3rd attached screenshot (soft lavender orbits + gliding accent dots).
 */
export function OrbitalRings({
  className = "",
  stroke = "#8b81c3",
  dotColor = "#6850a8",
  accentColor = "#0f766e",
  withSparkles = true,
}: {
  className?: string;
  stroke?: string;
  dotColor?: string;
  accentColor?: string;
  withSparkles?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 920 420"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Orbit 1: sweeping counter-clockwise ellipse */}
      <g transform="rotate(-11 460 210)">
        <ellipse
          cx="460"
          cy="210"
          rx="420"
          ry="128"
          stroke={stroke}
          strokeWidth="1.4"
          opacity="0.48"
        />
        <motion.circle
          cx="880"
          cy="210"
          r="5.5"
          fill={dotColor}
          animate={{
            cx: [880, 460, 40, 460, 880],
            cy: [210, 338, 210, 82, 210],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
      </g>

      {/* Orbit 2: tilted opposing ellipse */}
      <g transform="rotate(9 460 210)">
        <ellipse
          cx="460"
          cy="210"
          rx="390"
          ry="114"
          stroke={stroke}
          strokeWidth="1.25"
          strokeDasharray="6 6"
          opacity="0.4"
        />
        <motion.circle
          cx="70"
          cy="210"
          r="4.5"
          fill={accentColor}
          opacity="0.85"
          animate={{
            cx: [70, 460, 850, 460, 70],
            cy: [210, 96, 210, 324, 210],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />
      </g>

      {/* Orbit 3: wide soft outer ring */}
      <g transform="rotate(-3 460 210)">
        <ellipse
          cx="460"
          cy="210"
          rx="442"
          ry="152"
          stroke="#c8bdf0"
          strokeWidth="1.1"
          opacity="0.6"
        />
        <motion.circle
          cx="460"
          cy="58"
          r="3.8"
          fill="#a78bfa"
          animate={{
            cx: [460, 902, 460, 18, 460],
            cy: [58, 210, 362, 210, 58],
          }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
        />
      </g>

      {/* Crisp floating star/bubble accents on ring */}
      {withSparkles && (
        <>
          <g transform="translate(815 92)" fill={dotColor} opacity="0.65">
            <path d="M0 -8L2.2 -2.2L8 0L2.2 2.2L0 8L-2.2 2.2L-8 0L-2.2 -2.2Z" />
          </g>
          <g transform="translate(96 312)" fill="#a78bfa" opacity="0.65">
            <path d="M0 -6L1.7 -1.7L6 0L1.7 1.7L0 6L-1.7 1.7L-6 0L-1.7 -1.7Z" />
          </g>
          <circle cx="148" cy="84" r="4" fill="#d8f0ff" stroke={stroke} strokeWidth="1.2" opacity="0.85" />
          <circle cx="776" cy="336" r="5" fill="#ebe6f8" stroke={stroke} strokeWidth="1.2" opacity="0.8" />
        </>
      )}
    </svg>
  );
}
