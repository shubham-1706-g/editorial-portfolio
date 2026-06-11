import { useCallback, useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useSpring,
  type MotionStyle,
} from "motion/react"
import { CatSprite, type CatPose } from "./cat-sprite"
import { CAT_FOOD_EVENT, FoodSprite, type CatFoodDetail, type FoodKind } from "./food"

const POKE_PHRASES = [
  "meow ✱",
  "hey! watch the fur.",
  "mrrp?!",
  "I run this site.",
  "ship it, human.",
  "can't catch me!",
  "I debug by napping.",
  "namaste 🐾",
  "zero manual work. zero.",
]
const IDLE_PHRASES = ["meow.", "mrrp.", "…", "*yawn*", "*stretches*"]
const EAT_PHRASES: Record<FoodKind, string> = {
  fish: "om nom nom… fish ✱",
  milk: "lap lap lap…",
  kibble: "crunch crunch!",
}

const CAT_W = 76
const CAT_H = 60

let audioCtx: AudioContext | null = null
function getAudio() {
  audioCtx ??= new AudioContext()
  if (audioCtx.state === "suspended") void audioCtx.resume()
  return audioCtx
}

/** Synthesized "meow": a triangle wave that swoops up then slides down. */
function meow() {
  try {
    const ctx = getAudio()
    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = "triangle"
    osc.frequency.setValueAtTime(520, t)
    osc.frequency.linearRampToValueAtTime(880, t + 0.09)
    osc.frequency.exponentialRampToValueAtTime(330, t + 0.34)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.22, t + 0.04)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.38)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.4)
  } catch {
    /* audio blocked — the bubble still shows */
  }
}

/** Startled yelp for pokes: two sharp rising chirps, "MRRP!" */
function yelp() {
  try {
    const ctx = getAudio()
    const t = ctx.currentTime
    for (let i = 0; i < 2; i++) {
      const start = t + i * 0.11
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = "square"
      osc.frequency.setValueAtTime(640 + i * 160, start)
      osc.frequency.linearRampToValueAtTime(1150 + i * 120, start + 0.06)
      osc.frequency.exponentialRampToValueAtTime(500, start + 0.1)
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.11)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.12)
    }
  } catch {
    /* audio blocked */
  }
}

/** Single short cat burp: a low wobbly blip through a lowpass, ~0.25s. */
function burp() {
  try {
    const ctx = getAudio()
    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    const vibrato = ctx.createOscillator()
    const vibGain = ctx.createGain()
    osc.type = "sawtooth"
    osc.frequency.setValueAtTime(165, t)
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.22)
    vibrato.frequency.setValueAtTime(34, t)
    vibGain.gain.setValueAtTime(22, t)
    vibrato.connect(vibGain).connect(osc.frequency)
    filter.type = "lowpass"
    filter.frequency.setValueAtTime(420, t)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.25, t + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25)
    osc.connect(filter).connect(gain).connect(ctx.destination)
    osc.start(t)
    vibrato.start(t)
    osc.stop(t + 0.27)
    vibrato.stop(t + 0.27)
  } catch {
    /* audio blocked */
  }
}

const rand = (min: number, max: number) => min + Math.random() * (max - min)
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)

type Surface = "base" | "night" | "accent"

type Food = { x: number; y: number; kind: FoodKind; eatUntil: number | null }

type Brain = {
  perchIndex: number
  /** 0..1 position along the current perch's width */
  offset: number
  nextActionAt: number
  hopUntil: number
  roam: { x: number; y: number; until: number } | null
  food: Food | null
}

/** Fur color per background: accent on paper, bright accent on dark, ink on accent. */
const FUR_BY_SURFACE: Record<Surface, string> = {
  base: "var(--color-accent)",
  night: "var(--color-accent-bright)",
  accent: "var(--color-night)",
}

/**
 * A scroll-driven companion cat with a will of its own. Section headings
 * (and the hero name) carry data-cat-perch and act as platforms; sections
 * with data-cat-surface tell the cat what it's standing on so it can change
 * coat color. Scroll velocity knocks it off balance, poking startles it to a
 * random spot, and treats dragged from the FoodTray make it sprint over and
 * eat them.
 */
export function CatCompanion() {
  const [enabled] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [pose, setPose] = useState<CatPose>("sit")
  const [dir, setDir] = useState(1)
  const [surface, setSurface] = useState<Surface>("base")
  const [bubble, setBubble] = useState<string | null>(null)
  const [food, setFood] = useState<Food | null>(null)
  const poseRef = useRef<CatPose>("sit")
  const dirRef = useRef(1)
  const surfaceRef = useRef<Surface>("base")
  const bubbleTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const lastScrollY = useRef(0)
  const scrollVel = useRef(0)
  const brain = useRef<Brain>({
    perchIndex: -1,
    offset: 1,
    nextActionAt: 0,
    hopUntil: 0,
    roam: null,
    food: null,
  })

  // springs chase the current target; their lag is what creates the run
  const tx = useMotionValue(-80)
  const ty = useMotionValue(120)
  const sx = useSpring(tx, { stiffness: 60, damping: 16, mass: 0.9 })
  const sy = useSpring(ty, { stiffness: 110, damping: 14, mass: 0.7 })

  const say = useCallback((phrase: string, withMeow = false) => {
    setBubble(phrase)
    if (withMeow) meow()
    clearTimeout(bubbleTimer.current)
    bubbleTimer.current = setTimeout(() => setBubble(null), 2200)
  }, [])

  // treats dropped from the tray
  useEffect(() => {
    if (!enabled) return
    const onFood = (e: Event) => {
      const d = (e as CustomEvent<CatFoodDetail>).detail
      const f: Food = {
        x: clamp(d.x, 20, window.innerWidth - 52),
        y: clamp(d.y, 96, window.innerHeight - 56),
        kind: d.kind,
        eatUntil: null,
      }
      brain.current.food = f
      brain.current.roam = null
      setFood(f)
      say("mrrow!?", true)
    }
    window.addEventListener(CAT_FOOD_EVENT, onFood)
    return () => window.removeEventListener(CAT_FOOD_EVENT, onFood)
  }, [enabled, say])

  useAnimationFrame(() => {
    if (!enabled) return
    const els = document.querySelectorAll<HTMLElement>("[data-cat-perch]")
    if (!els.length) return
    const now = performance.now()
    const b = brain.current

    // smoothed scroll velocity: scrolling visibly knocks the cat off its perch
    const scrollY = window.scrollY
    scrollVel.current = scrollVel.current * 0.86 + (scrollY - lastScrollY.current) * 0.14
    lastScrollY.current = scrollY

    // the perch whose top edge is nearest the cat's preferred line of sight
    const line = window.innerHeight * 0.4
    let best: DOMRect | null = null
    let bestDist = Infinity
    let bestIndex = 0
    for (let i = 0; i < els.length; i++) {
      const rect = els[i].getBoundingClientRect()
      const dist = Math.abs(rect.top - line)
      if (dist < bestDist) {
        bestDist = dist
        best = rect
        bestIndex = i
      }
    }
    if (!best) return

    // a new perch came into range: land somewhere random on it,
    // biased toward the far side so the cat crosses the page
    if (bestIndex !== b.perchIndex) {
      b.perchIndex = bestIndex
      b.roam = null
      b.offset = b.offset > 0.5 ? rand(0, 0.35) : rand(0.65, 1)
      b.nextActionAt = now + rand(2000, 5000)
    }

    let targetX: number
    let targetY: number
    if (b.food) {
      // dinner takes priority over everything
      targetX = b.food.x - CAT_W * 0.55
      targetY = b.food.y - CAT_H * 0.5
    } else if (b.roam && now < b.roam.until) {
      // zoomies / startled dash
      targetX = b.roam.x
      targetY = b.roam.y
    } else {
      if (b.roam) b.roam = null
      const span = Math.max(best.width - CAT_W, 0)
      targetX = best.left + b.offset * span
      targetY = best.top - CAT_H + 8
    }

    // scroll momentum throws the cat off target — it has to scramble back
    const kick = clamp(scrollVel.current * 6, -220, 220)
    targetY -= kick
    targetX += clamp(scrollVel.current * 2.2, -90, 90) * (b.offset > 0.5 ? -1 : 1)

    targetX = clamp(targetX, 12, window.innerWidth - CAT_W - 12)
    targetY = clamp(targetY, 72, window.innerHeight - CAT_H - 24)
    tx.set(targetX)
    ty.set(targetY)

    const dx = targetX - sx.get()
    const dy = targetY - sy.get()
    const settled = Math.abs(dx) < 10 && Math.abs(dy) < 10 && Math.abs(kick) < 6

    // what is the cat standing on? swap coat color to stay visible
    const catMidY = sy.get() + CAT_H * 0.6
    let surf: Surface = "base"
    const surfaceEls = document.querySelectorAll<HTMLElement>("[data-cat-surface]")
    for (const el of surfaceEls) {
      const r = el.getBoundingClientRect()
      if (catMidY >= r.top && catMidY <= r.bottom) {
        surf = (el.dataset.catSurface as Surface) ?? "base"
        break
      }
    }
    if (surf !== surfaceRef.current) {
      surfaceRef.current = surf
      setSurface(surf)
    }

    // eating sequence: arrive → munch for a while → finish happy
    if (b.food) {
      if (!b.food.eatUntil && settled) {
        b.food.eatUntil = now + 2200
        say(EAT_PHRASES[b.food.kind])
      } else if (b.food.eatUntil && now > b.food.eatUntil) {
        b.food = null
        setFood(null)
        say("*burp* …purrr ♥")
        burp()
        b.nextActionAt = now + rand(2000, 4000)
      }
    } else if (settled && now > b.nextActionAt) {
      // idle long enough → do something on its own
      const roll = Math.random()
      if (roll < 0.4) {
        // saunter to a random spot on this perch
        b.offset = Math.random()
      } else if (roll < 0.6) {
        // hop in place
        b.hopUntil = now + 480
      } else if (roll < 0.75) {
        // mutter to itself
        say(IDLE_PHRASES[Math.floor(Math.random() * IDLE_PHRASES.length)])
      } else if (roll < 0.87) {
        // zoomies: dash to a random spot near the floor, then come back
        b.roam = {
          x: rand(20, window.innerWidth - CAT_W - 20),
          y: window.innerHeight - CAT_H - rand(24, 90),
          until: now + rand(2600, 4200),
        }
      }
      // otherwise: keep loafing
      b.nextActionAt = now + rand(2500, 7000)
    }

    const hopping = now < b.hopUntil
    const next: CatPose = hopping
      ? "jump"
      : Math.abs(dy) > 56
        ? "jump"
        : Math.abs(dx) > 18
          ? "run"
          : "sit"
    if (next !== poseRef.current) {
      poseRef.current = next
      setPose(next)
    }
    if (Math.abs(dx) > 8) {
      const d = dx > 0 ? 1 : -1
      if (d !== dirRef.current) {
        dirRef.current = d
        setDir(d)
      }
    }
  })

  /** startled: meow, hop, and bolt to a random spot on screen */
  const poke = () => {
    const b = brain.current
    const now = performance.now()
    b.hopUntil = now + 420
    if (!b.food) {
      b.roam = {
        x: rand(20, window.innerWidth - CAT_W - 20),
        y: rand(window.innerHeight * 0.35, window.innerHeight - CAT_H - 24),
        until: now + rand(2800, 4500),
      }
      b.nextActionAt = now + rand(3000, 6000)
    }
    yelp()
    say(POKE_PHRASES[Math.floor(Math.random() * POKE_PHRASES.length)])
  }

  if (!enabled) return null

  const style = {
    x: sx,
    y: sy,
    "--cat-fur": FUR_BY_SURFACE[surface],
  } as unknown as MotionStyle

  return (
    <>
      {/* dropped treat, waiting to be eaten */}
      <AnimatePresence>
        {food && (
          <motion.div
            key={`${food.kind}-${food.x}-${food.y}`}
            initial={{ opacity: 0, scale: 0.4, y: -10 }}
            animate={{ opacity: 1, scale: [1, 0.96, 1], y: 0 }}
            exit={{ opacity: 0, scale: 0.3 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none fixed z-[93]"
            style={{ left: food.x - 16, top: food.y - 16 }}
          >
            <FoodSprite kind={food.kind} className="size-8 drop-shadow" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div style={style} className="pointer-events-none fixed left-0 top-0 z-[94]">
        <AnimatePresence>
          {bubble && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border-2 border-ink bg-paper px-3 py-1 font-serif text-sm italic text-ink shadow-[3px_3px_0_var(--color-accent)]"
            >
              {bubble}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onPointerDown={poke}
          whileTap={{ scale: 0.85, rotate: -8 }}
          className="pointer-events-auto block"
          aria-label="A small cat companion — tap it to hear it talk"
        >
          <motion.span
            animate={pose === "jump" ? { y: [0, -26, 0] } : { y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={`block ${dir === -1 ? "-scale-x-100" : ""}`}
          >
            <CatSprite pose={pose} />
          </motion.span>
        </motion.button>
      </motion.div>
    </>
  )
}
