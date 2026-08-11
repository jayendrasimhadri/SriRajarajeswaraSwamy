import type { OrnamentVariant } from "@/data/temple";

/**
 * Hand-drawn devotional line art, used wherever a real temple photograph is
 * not yet available.
 *
 * These are deliberately illustrative rather than photographic: showing an
 * unrelated temple's photograph as if it were Sri Rajarajeswara Swamy Temple
 * would misrepresent the temple. They are also tiny (inline SVG, no network
 * request), so placeholder tiles cost nothing to load.
 */

type OrnamentProps = {
  variant: OrnamentVariant;
  className?: string;
};

const STROKE = "currentColor";

function Gopuram() {
  return (
    <g fill="none" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {/* Stacked tiers of the tower, narrowing toward the top */}
      {[0, 1, 2, 3].map((tier) => {
        const y = 150 - tier * 26;
        const inset = tier * 11;
        return (
          <g key={tier}>
            <path d={`M${42 + inset} ${y} L${48 + inset} ${y - 22} H${152 - inset} L${158 - inset} ${y} Z`} />
            <path d={`M${42 + inset} ${y} H${158 - inset}`} strokeWidth={3} />
          </g>
        );
      })}
      {/* Sanctum doorway */}
      <path d="M88 150 V118 a12 12 0 0 1 24 0 V150" />
      {/* Kalasam finial */}
      <path d="M100 48 v-8" strokeWidth={3} />
      <circle cx="100" cy="34" r="6" />
      <path d="M92 48 h16" strokeWidth={3} />
      {/* Base plinth */}
      <path d="M34 150 h132 v10 H34 Z" />
    </g>
  );
}

function Lingam() {
  return (
    <g fill="none" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {/* Yoni pitha */}
      <path d="M52 138 h96 a10 10 0 0 0 10 -10 v-6 H42 v6 a10 10 0 0 0 10 10 Z" />
      <path d="M42 122 h116" strokeWidth={3} />
      <path d="M148 128 h18" />
      {/* Lingam */}
      <path d="M78 122 v-32 a22 22 0 0 1 44 0 v32" />
      {/* Three horizontal vibhuti lines */}
      <path d="M84 96 h32M84 104 h32M84 112 h32" strokeWidth={1.5} opacity={0.75} />
      {/* Abhishekam vessel above */}
      <path d="M88 52 h24 l-4 12 h-16 Z" />
      <path d="M100 64 v10" strokeWidth={1.5} strokeDasharray="2 5" />
      {/* Platform steps */}
      <path d="M46 148 h108M56 158 h88" strokeWidth={3} />
    </g>
  );
}

function Lotus() {
  return (
    <g fill="none" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {/* Outer petals */}
      {[-70, -45, -20, 0, 20, 45, 70].map((angle) => (
        <path
          key={angle}
          d="M100 118 C82 92 88 62 100 46 C112 62 118 92 100 118 Z"
          transform={`rotate(${angle} 100 118)`}
          opacity={angle === 0 ? 1 : 0.85}
        />
      ))}
      {/* Inner petals */}
      {[-30, 0, 30].map((angle) => (
        <path
          key={angle}
          d="M100 116 C90 100 93 82 100 72 C107 82 110 100 100 116 Z"
          transform={`rotate(${angle} 100 116)`}
          strokeWidth={1.5}
        />
      ))}
      {/* Water line */}
      <path d="M40 132 q14 -6 28 0 t28 0 t28 0 t28 0" strokeWidth={1.5} opacity={0.7} />
      <path d="M52 146 q14 -6 28 0 t28 0 t28 0" strokeWidth={1.5} opacity={0.45} />
    </g>
  );
}

function Veena() {
  return (
    <g fill="none" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {/* Resonator gourd */}
      <ellipse cx="66" cy="126" rx="30" ry="26" />
      <ellipse cx="66" cy="126" rx="9" ry="8" />
      {/* Neck */}
      <path d="M88 108 L150 52" strokeWidth={4} />
      <path d="M82 102 L144 46" strokeWidth={4} />
      {/* Upper gourd */}
      <circle cx="152" cy="44" r="14" />
      {/* Tuning pegs */}
      <path d="M138 40 l-8 -8M146 32 l-8 -8" strokeWidth={2.5} />
      {/* Strings */}
      <path d="M84 110 L146 50M87 113 L149 53" strokeWidth={0.9} opacity={0.8} />
      {/* Lotus beneath, for Saraswati */}
      <path d="M40 160 q26 -14 52 0" strokeWidth={1.5} opacity={0.6} />
    </g>
  );
}

function Navagraha() {
  // The classic navagraha arrangement: a 3x3 grid with the sun at the centre.
  const cells = [0, 1, 2].flatMap((row) => [0, 1, 2].map((col) => ({ row, col })));
  return (
    <g fill="none" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="40" y="40" width="120" height="120" rx="6" />
      <path d="M80 40 V160M120 40 V160M40 80 H160M40 120 H160" strokeWidth={1.2} opacity={0.6} />
      {cells.map(({ row, col }) => {
        const cx = 60 + col * 40;
        const cy = 60 + row * 40;
        const isCentre = row === 1 && col === 1;
        return (
          <g key={`${row}-${col}`}>
            <circle cx={cx} cy={cy} r={isCentre ? 13 : 9} strokeWidth={isCentre ? 2.5 : 2} />
            {isCentre &&
              [0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <path
                  key={angle}
                  d={`M${cx} ${cy - 16} v-5`}
                  transform={`rotate(${angle} ${cx} ${cy})`}
                  strokeWidth={1.8}
                />
              ))}
          </g>
        );
      })}
    </g>
  );
}

function Kalasam() {
  return (
    <g fill="none" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {/* Pot */}
      <path d="M70 96 q-12 26 0 46 q30 12 60 0 q12 -20 0 -46 Z" />
      <path d="M66 96 h68" strokeWidth={3} />
      <path d="M74 110 q26 8 52 0" strokeWidth={1.2} opacity={0.6} />
      {/* Mango leaves around the rim */}
      {[-52, -26, 0, 26, 52].map((angle) => (
        <path
          key={angle}
          d="M100 94 C92 82 94 68 100 60 C106 68 108 82 100 94 Z"
          transform={`rotate(${angle} 100 96)`}
          strokeWidth={1.6}
        />
      ))}
      {/* Coconut */}
      <ellipse cx="100" cy="52" rx="13" ry="16" />
      <path d="M100 36 v-8" strokeWidth={2.5} />
      {/* Base */}
      <path d="M64 152 h72" strokeWidth={3} />
    </g>
  );
}

/** One side of the symmetrical Nandi face; mirrored for the other. */
function NandiHalf() {
  return (
    <>
      {/* Horn, sweeping out and up */}
      <path d="M78 76 C62 70 48 58 38 44 C52 44 68 54 78 68" strokeWidth={2.2} />
      {/* Ear, below the horn */}
      <path d="M70 100 C58 94 46 98 42 108 C50 114 62 112 70 106" strokeWidth={1.8} />
      {/* Eye */}
      <circle cx="84" cy="106" r="4" strokeWidth={1.8} />
    </>
  );
}

function Nandi() {
  /* Nandi face-on. A frontal view reads unmistakably as a bull at small
     sizes, where a profile view kept reading as a hare. */
  return (
    <g fill="none" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {/* Face */}
      <path d="M100 62 C118 62 132 74 132 96 C132 118 122 150 100 150 C78 150 68 118 68 96 C68 74 82 62 100 62 Z" />
      {/* Forehead ornament */}
      <path d="M100 74 l6 10 h-12 Z" strokeWidth={1.6} />
      {/* Muzzle */}
      <path d="M86 126 C86 118 114 118 114 126 C114 138 108 146 100 146 C92 146 86 138 86 126 Z" strokeWidth={1.6} />
      <circle cx="94" cy="130" r="1.8" strokeWidth={1.3} />
      <circle cx="106" cy="130" r="1.8" strokeWidth={1.3} />
      <path d="M94 139 q6 4 12 0" strokeWidth={1.3} />

      <NandiHalf />
      <g transform="translate(200,0) scale(-1,1)">
        <NandiHalf />
      </g>

      {/* Garland and bell at the neck */}
      <path d="M74 150 C84 162 116 162 126 150" strokeWidth={1.6} />
      <path d="M100 160 v4" strokeWidth={1.5} />
      <path d="M94 164 h12 l-2.5 12 h-7 Z" strokeWidth={1.6} />
    </g>
  );
}


function Trishul() {
  return (
    <g fill="none" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {/* Central prong */}
      <path d="M100 34 v92" strokeWidth={3} />
      <path d="M100 34 l-6 12 h12 Z" />
      {/* Side prongs curving inward */}
      <path d="M72 52 q-4 26 12 34" />
      <path d="M72 52 l-6 11 h12 Z" />
      <path d="M128 52 q4 26 -12 34" />
      <path d="M128 52 l-6 11 h12 Z" />
      {/* Cross-piece */}
      <path d="M74 86 q26 10 52 0" strokeWidth={2.2} />
      {/* Shaft with binding */}
      <path d="M100 126 v40" strokeWidth={3} />
      <path d="M92 132 h16M92 142 h16" strokeWidth={1.4} opacity={0.75} />
      {/* Damaru knot */}
      <path d="M88 156 q12 -8 24 0 q-12 8 -24 0 Z" strokeWidth={1.6} />
    </g>
  );
}

function Gada() {
  return (
    <g fill="none" stroke={STROKE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {/* Mace head */}
      <path d="M100 36 q22 0 22 22 q0 22 -22 26 q-22 -4 -22 -26 q0 -22 22 -22 Z" />
      <path d="M78 58 h44" strokeWidth={1.4} opacity={0.7} />
      <path d="M100 36 v48" strokeWidth={1.4} opacity={0.7} />
      {/* Crown finial */}
      <path d="M100 36 v-9" strokeWidth={2.5} />
      <circle cx="100" cy="23" r="4.5" />
      {/* Collar */}
      <path d="M86 88 h28 l-4 10 h-20 Z" />
      {/* Shaft with grip bindings */}
      <path d="M100 98 v56" strokeWidth={4} />
      <path d="M91 116 h18M91 128 h18M91 140 h18" strokeWidth={1.4} opacity={0.7} />
      {/* Pommel */}
      <path d="M90 154 h20 v8 h-20 Z" />
      {/* Small lotus base */}
      <path d="M76 172 q24 -12 48 0" strokeWidth={1.6} opacity={0.75} />
    </g>
  );
}

const VARIANTS: Record<OrnamentVariant, () => React.JSX.Element> = {
  gopuram: Gopuram,
  lingam: Lingam,
  lotus: Lotus,
  veena: Veena,
  navagraha: Navagraha,
  kalasam: Kalasam,
  nandi: Nandi,
  trishul: Trishul,
  gada: Gada,
};

export function Ornament({ variant, className }: OrnamentProps) {
  const Shape = VARIANTS[variant];
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <Shape />
    </svg>
  );
}

/**
 * A radiating mandala used as a quiet decorative accent. Purely ornamental.
 */
export function Mandala({ className, petals = 16 }: { className?: string; petals?: number }) {
  const ring = Array.from({ length: petals }, (_, index) => (index * 360) / petals);
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke={STROKE} strokeWidth={1.1} strokeLinecap="round">
        <circle cx="100" cy="100" r="94" opacity={0.35} />
        <circle cx="100" cy="100" r="72" opacity={0.5} />
        <circle cx="100" cy="100" r="30" opacity={0.6} />
        {ring.map((angle) => (
          <path
            key={angle}
            d="M100 70 C92 54 94 36 100 24 C106 36 108 54 100 70 Z"
            transform={`rotate(${angle} 100 100)`}
            opacity={0.55}
          />
        ))}
        {ring.map((angle) => (
          <path
            key={`tick-${angle}`}
            d="M100 76 v-6"
            transform={`rotate(${angle + 180 / petals} 100 100)`}
            opacity={0.7}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * The `ॐ ✦ ॐ` divider used between sections.
 */
export function OmDivider({ className = "justify-center" }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-3 text-gold ${className}`}
      role="presentation"
      aria-hidden="true"
    >
      <span className="rule-gold h-px w-12 sm:w-20" />
      <span className="devanagari text-lg leading-none sm:text-xl">ॐ</span>
      <span className="text-xs leading-none text-saffron">✦</span>
      <span className="devanagari text-lg leading-none sm:text-xl">ॐ</span>
      <span className="rule-gold h-px w-12 sm:w-20" />
    </div>
  );
}
