export type CatPose = "sit" | "run" | "jump"

/* shading derived from the theme accent so the cat stays "3D" in both editions */
const FUR = "url(#cc-body)"
const FUR_DARK = "color-mix(in srgb, var(--cat-fur, var(--color-accent)), black 32%)"
const FUR_LIGHT = "color-mix(in srgb, var(--cat-fur, var(--color-accent)), white 30%)"
const BELLY = "color-mix(in srgb, var(--cat-fur, var(--color-accent)), white 52%)"
const STRIPE = "color-mix(in srgb, var(--cat-fur, var(--color-accent)), black 45%)"
const INNER_EAR = "color-mix(in srgb, var(--cat-fur, var(--color-accent)), white 65%)"

function Defs() {
  return (
    <defs>
      <radialGradient id="cc-body" cx="38%" cy="28%" r="85%">
        <stop offset="0%" stopColor={FUR_LIGHT} />
        <stop offset="55%" stopColor="var(--cat-fur, var(--color-accent))" />
        <stop offset="100%" stopColor={FUR_DARK} />
      </radialGradient>
      <radialGradient id="cc-head" cx="42%" cy="30%" r="80%">
        <stop offset="0%" stopColor={FUR_LIGHT} />
        <stop offset="60%" stopColor="var(--cat-fur, var(--color-accent))" />
        <stop offset="100%" stopColor={FUR_DARK} />
      </radialGradient>
      <linearGradient id="cc-limb" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--cat-fur, var(--color-accent))" />
        <stop offset="100%" stopColor={FUR_DARK} />
      </linearGradient>
      <filter id="cc-soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.6" />
      </filter>
    </defs>
  )
}

function Eye({ cx, cy, r = 3 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 1.15} fill="#f8f4ea" />
      <circle cx={cx + 0.4} cy={cy + 0.4} r={r * 0.62} fill="var(--color-night)" />
      <circle cx={cx + 1.1} cy={cy - 0.7} r={r * 0.22} fill="#ffffff" />
    </g>
  )
}

/**
 * Detailed pseudo-3D cat, gradient-shaded, facing right.
 * Tails/legs/eyes animate via the cat-* CSS classes.
 */
export function CatSprite({ pose }: { pose: CatPose }) {
  return (
    <svg
      viewBox="0 0 80 64"
      className="h-12 w-[60px] drop-shadow-sm md:h-16 md:w-20"
      aria-hidden
    >
      <Defs />

      {pose === "sit" && (
        <g>
          <ellipse cx="42" cy="60" rx="21" ry="3.4" fill="var(--color-night)" opacity="0.14" filter="url(#cc-soft)" />
          {/* tail curling around the body */}
          <path
            d="M22 56 C8 56 4 44 12 38"
            stroke="url(#cc-limb)"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            className="cat-tail"
          />
          <circle cx="12.5" cy="37" r="4" fill={FUR_DARK} className="cat-tail" />
          {/* body mass */}
          <ellipse cx="36" cy="45" rx="19" ry="15" fill={FUR} />
          {/* haunch for depth */}
          <ellipse cx="28" cy="48" rx="11" ry="10" fill={FUR_DARK} opacity="0.55" />
          <ellipse cx="27" cy="47" rx="9.5" ry="8.5" fill={FUR} />
          {/* back stripes */}
          <g stroke={STRIPE} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7">
            <path d="M28 33 q5 -3 10 -1" />
            <path d="M25 38 q6 -3 12 -1" />
            <path d="M23 44 q5 -2 9 -1" />
          </g>
          {/* chest */}
          <ellipse cx="48" cy="45" rx="8" ry="11" fill={BELLY} opacity="0.9" />
          {/* front legs + paws */}
          <rect x="42" y="38" width="6" height="20" rx="3" fill="url(#cc-limb)" />
          <rect x="50" y="38" width="6" height="20" rx="3" fill="url(#cc-limb)" />
          <ellipse cx="45" cy="57.5" rx="4" ry="2.6" fill={FUR_LIGHT} />
          <ellipse cx="53" cy="57.5" rx="4" ry="2.6" fill={FUR_LIGHT} />
          {/* ears */}
          <path d="M44 14 L46 1 L55 9 Z" fill={FUR_DARK} />
          <path d="M46.5 11.5 L47.5 5 L52.5 9.5 Z" fill={INNER_EAR} />
          <path d="M58 9 L67 -0.5 L69 13 Z" fill={FUR_DARK} />
          <path d="M60.5 9.5 L65.5 4.5 L66.5 11.5 Z" fill={INNER_EAR} />
          {/* head */}
          <circle cx="56" cy="22" r="14.5" fill="url(#cc-head)" />
          {/* head stripes */}
          <g stroke={STRIPE} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.7">
            <path d="M52 9.5 l0 4" />
            <path d="M56.5 9 l0 4.5" />
            <path d="M61 9.5 l-0.5 4" />
          </g>
          {/* cheeks + muzzle */}
          <ellipse cx="60" cy="28.5" rx="8" ry="5.6" fill={BELLY} opacity="0.85" />
          <g className="cat-blink">
            <Eye cx={51} cy={21} />
            <Eye cx={62.5} cy={21} />
          </g>
          <path d="M55.6 26.5 h4 l-2 2.6 Z" fill={FUR_DARK} />
          <path d="M57.6 29.1 q-1.6 2.2 -3.6 1" stroke="var(--color-night)" strokeWidth="1" fill="none" opacity="0.55" />
          <path d="M57.6 29.1 q1.6 2.2 3.6 1" stroke="var(--color-night)" strokeWidth="1" fill="none" opacity="0.55" />
          {/* whiskers */}
          <g stroke="#f8f4ea" strokeWidth="1" opacity="0.85">
            <line x1="66" y1="26" x2="78" y2="23.5" />
            <line x1="66" y1="28.5" x2="78" y2="29.5" />
            <line x1="47" y1="26" x2="38" y2="24.5" />
          </g>
        </g>
      )}

      {pose === "run" && (
        <g>
          <ellipse cx="40" cy="60" rx="26" ry="3" fill="var(--color-night)" opacity="0.12" filter="url(#cc-soft)" />
          {/* speed lines */}
          <g stroke="var(--cat-fur, var(--color-accent))" strokeWidth="1.6" strokeLinecap="round" opacity="0.35">
            <line x1="2" y1="26" x2="12" y2="26" />
            <line x1="0" y1="34" x2="9" y2="34" />
          </g>
          {/* streaming tail */}
          <path
            d="M14 34 C4 30 2 22 8 18"
            stroke="url(#cc-limb)"
            strokeWidth="6.5"
            strokeLinecap="round"
            fill="none"
            className="cat-tail-fast"
          />
          {/* legs galloping */}
          <g className="cat-leg-a">
            <rect x="18" y="42" width="5.5" height="16" rx="2.7" fill="url(#cc-limb)" />
            <ellipse cx="20.7" cy="57" rx="3.4" ry="2.2" fill={FUR_LIGHT} />
          </g>
          <g className="cat-leg-b">
            <rect x="27" y="42" width="5.5" height="16" rx="2.7" fill="url(#cc-limb)" />
            <ellipse cx="29.7" cy="57" rx="3.4" ry="2.2" fill={FUR_LIGHT} />
          </g>
          <g className="cat-leg-b">
            <rect x="47" y="42" width="5.5" height="16" rx="2.7" fill="url(#cc-limb)" />
            <ellipse cx="49.7" cy="57" rx="3.4" ry="2.2" fill={FUR_LIGHT} />
          </g>
          <g className="cat-leg-a">
            <rect x="56" y="42" width="5.5" height="16" rx="2.7" fill="url(#cc-limb)" />
            <ellipse cx="58.7" cy="57" rx="3.4" ry="2.2" fill={FUR_LIGHT} />
          </g>
          {/* stretched body */}
          <ellipse cx="38" cy="38" rx="25" ry="11.5" fill={FUR} />
          <ellipse cx="24" cy="40" rx="11" ry="9" fill={FUR_DARK} opacity="0.5" />
          <ellipse cx="23" cy="39" rx="9.5" ry="8" fill={FUR} />
          <ellipse cx="42" cy="43" rx="14" ry="6" fill={BELLY} opacity="0.7" />
          <g stroke={STRIPE} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.65">
            <path d="M28 30 q6 -3 12 -1.5" />
            <path d="M24 35 q7 -3 13 -1.5" />
            <path d="M40 29.5 q5 -2 10 -1" />
          </g>
          {/* ears swept back */}
          <path d="M52 22 L51 11 L60 16 Z" fill={FUR_DARK} />
          <path d="M62 15 L69 8 L70 19 Z" fill={FUR_DARK} />
          <path d="M64 15.5 L67.5 11.5 L68 17.5 Z" fill={INNER_EAR} />
          {/* head leaning forward */}
          <circle cx="62" cy="28" r="12.5" fill="url(#cc-head)" />
          <ellipse cx="66" cy="33" rx="6.6" ry="4.6" fill={BELLY} opacity="0.85" />
          <g className="cat-blink">
            <Eye cx={58.5} cy={26.5} r={2.6} />
            <Eye cx={68} cy={26.5} r={2.6} />
          </g>
          <path d="M63.6 31 h3.4 l-1.7 2.2 Z" fill={FUR_DARK} />
          <g stroke="#f8f4ea" strokeWidth="1" opacity="0.85">
            <line x1="71" y1="30.5" x2="80" y2="28.5" />
            <line x1="71" y1="32.5" x2="80" y2="33.5" />
          </g>
        </g>
      )}

      {pose === "jump" && (
        <g transform="rotate(-16 40 32)">
          {/* dust puffs at takeoff */}
          <g fill="var(--color-ink-faint)" opacity="0.4">
            <circle cx="6" cy="56" r="2.2" />
            <circle cx="12" cy="59" r="1.5" />
            <circle cx="3" cy="60" r="1.2" />
          </g>
          {/* tail flung upward */}
          <path
            d="M16 32 C7 34 2 42 5 50"
            stroke="url(#cc-limb)"
            strokeWidth="6.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* extended limbs */}
          <path d="M54 38 L70 30" stroke="url(#cc-limb)" strokeWidth="6" strokeLinecap="round" />
          <path d="M50 41 L63 37" stroke="url(#cc-limb)" strokeWidth="6" strokeLinecap="round" />
          <path d="M22 40 L8 52" stroke="url(#cc-limb)" strokeWidth="6" strokeLinecap="round" />
          <path d="M26 42 L16 55" stroke="url(#cc-limb)" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="70" cy="29.5" rx="3.4" ry="2.4" fill={FUR_LIGHT} />
          <ellipse cx="8.5" cy="51.5" rx="3.2" ry="2.4" fill={FUR_LIGHT} />
          {/* stretched body */}
          <ellipse cx="38" cy="36" rx="24" ry="10" fill={FUR} />
          <ellipse cx="26" cy="38" rx="10" ry="8" fill={FUR_DARK} opacity="0.5" />
          <ellipse cx="25" cy="37" rx="9" ry="7" fill={FUR} />
          <ellipse cx="42" cy="40.5" rx="13" ry="5" fill={BELLY} opacity="0.7" />
          <g stroke={STRIPE} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.65">
            <path d="M30 28.5 q6 -3 12 -1.5" />
            <path d="M26 33 q7 -3 13 -1.5" />
          </g>
          {/* perked ears */}
          <path d="M52 18 L53 6 L61 13 Z" fill={FUR_DARK} />
          <path d="M54.5 15.5 L55.5 9.5 L59.5 13 Z" fill={INNER_EAR} />
          <path d="M63 12 L71 5 L72 16 Z" fill={FUR_DARK} />
          {/* head */}
          <circle cx="62" cy="25" r="12.5" fill="url(#cc-head)" />
          <ellipse cx="66" cy="30" rx="6.6" ry="4.6" fill={BELLY} opacity="0.85" />
          <Eye cx={58.5} cy={23.5} r={2.9} />
          <Eye cx={68} cy={23.5} r={2.9} />
          <path d="M63.6 28 h3.4 l-1.7 2.2 Z" fill={FUR_DARK} />
          <g stroke="#f8f4ea" strokeWidth="1" opacity="0.85">
            <line x1="71" y1="27.5" x2="80" y2="25.5" />
            <line x1="71" y1="29.5" x2="80" y2="30.5" />
          </g>
        </g>
      )}
    </svg>
  )
}
