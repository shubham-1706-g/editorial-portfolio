import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"

export type FoodKind = "fish" | "milk" | "kibble"

export const CAT_FOOD_EVENT = "cat-food"
export type CatFoodDetail = { x: number; y: number; kind: FoodKind }

/** Cute little food icons, theme-aware via the accent token. */
export function FoodSprite({ kind, className }: { kind: FoodKind; className?: string }) {
  if (kind === "fish") {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden>
        <path
          d="M3 16 Q11 7 21 13 Q23 14 24 16 Q23 18 21 19 Q11 25 3 16 Z"
          fill="var(--color-accent)"
        />
        <path d="M23 16 L30 9 L28 16 L30 23 Z" fill="var(--color-accent)" />
        <path
          d="M12 11 q3 4 0 9"
          stroke="color-mix(in srgb, var(--color-accent), black 35%)"
          strokeWidth="1.4"
          fill="none"
        />
        <circle cx="8.5" cy="14.5" r="1.9" fill="#f8f4ea" />
        <circle cx="8.9" cy="14.8" r="0.9" fill="var(--color-night)" />
      </svg>
    )
  }
  if (kind === "milk") {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden>
        <path d="M10 9 L13 3.5 L24 3.5 L21 9 Z" fill="var(--color-accent)" />
        <rect x="10" y="9" width="11" height="19" rx="1.5" fill="#fdfcf6" stroke="var(--color-ink)" strokeWidth="1.4" />
        <rect x="10" y="15" width="11" height="5" fill="var(--color-accent)" opacity="0.9" />
        <path
          d="M14.5 23.5 q1 -2.4 1.8 0 q0.9 2.2 -0.9 2.2 q-1.8 0 -0.9 -2.2"
          fill="var(--color-accent)"
          opacity="0.7"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <g fill="#9a6b3f">
        <circle cx="12" cy="13" r="2.4" />
        <circle cx="18" cy="11.5" r="2.4" />
        <circle cx="22" cy="14.5" r="2.2" />
        <circle cx="15.5" cy="15.5" r="2.2" />
      </g>
      <path
        d="M5 16 h22 a1 1 0 0 1 1 1.2 c-0.8 5.2 -5.6 8.3 -12 8.3 s-11.2 -3.1 -12 -8.3 a1 1 0 0 1 1 -1.2 Z"
        fill="var(--color-accent)"
      />
      <path d="M6.5 20 h19" stroke="#f8f4ea" strokeWidth="1.6" opacity="0.6" />
    </svg>
  )
}

const ITEMS: { kind: FoodKind; label: string }[] = [
  { kind: "fish", label: "fish" },
  { kind: "milk", label: "milk" },
  { kind: "kibble", label: "snacks" },
]

/**
 * Treats tray pinned to the bottom-left corner. Hover (or tap) to open,
 * then drag a treat anywhere on the page — dropping it dispatches a
 * CAT_FOOD_EVENT that the cat companion picks up and runs to.
 */
export function FoodTray() {
  const [open, setOpen] = useState(false)
  const [dragging, setDragging] = useState(false)

  return (
    <div
      className="fixed bottom-6 left-6 z-[96] flex flex-col items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => !dragging && setOpen(false)}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 350, damping: 24 }}
            className="mb-3 flex flex-col items-center gap-3 rounded-full border-2 border-ink bg-paper px-2.5 py-3 shadow-[4px_4px_0_var(--color-accent)]"
          >
            {ITEMS.map((item) => (
              <motion.div
                key={item.kind}
                drag
                dragSnapToOrigin
                dragMomentum={false}
                whileDrag={{ scale: 1.25, zIndex: 60 }}
                whileHover={{ scale: 1.15 }}
                onDragStart={() => setDragging(true)}
                onDragEnd={(_, info) => {
                  setDragging(false)
                  setOpen(false)
                  // ignore tiny accidental drags that stay in the tray
                  if (Math.hypot(info.offset.x, info.offset.y) < 48) return
                  window.dispatchEvent(
                    new CustomEvent<CatFoodDetail>(CAT_FOOD_EVENT, {
                      detail: {
                        x: info.point.x - window.scrollX,
                        y: info.point.y - window.scrollY,
                        kind: item.kind,
                      },
                    })
                  )
                }}
                className="cursor-grab touch-none active:cursor-grabbing"
                title={`drag the ${item.label} to the cat`}
                data-cursor
              >
                <FoodSprite kind={item.kind} className="size-9" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open the cat treats tray"
        className="grid size-12 place-items-center rounded-full border-2 border-ink bg-paper shadow-[3px_3px_0_var(--color-accent)] transition-transform hover:scale-105"
      >
        <FoodSprite kind="fish" className="size-7" />
      </button>
      <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-faint">
        treats
      </span>
    </div>
  )
}
