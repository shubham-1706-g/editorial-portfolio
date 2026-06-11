import { useEffect, useRef } from "react"
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"
import { ArrowDown } from "lucide-react"
import { HeroScene } from "@/components/three/hero-scene"
import { Counter } from "@/components/counter"
import { SplitWords } from "@/components/reveal"
import { stats } from "@/data/portfolio"
import { scrollToId } from "@/lib/scroll"

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  // content drifts slightly against the mouse, opposite the 3D camera rig
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const tx = useSpring(useTransform(mx, [-1, 1], [10, -10]), { stiffness: 60, damping: 20 })
  const ty = useSpring(useTransform(my, [-1, 1], [8, -8]), { stiffness: 60, damping: 20 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [mx, my])

  // scene + copy ease away as you scroll into the page
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={ref} className="relative flex min-h-svh flex-col overflow-hidden">
      {/* warm drifting glows behind the scene */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -right-32 top-[-10%] size-[36rem] animate-aurora-1 rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute -left-40 bottom-[-15%] size-[32rem] animate-aurora-2 rounded-full bg-cream blur-[100px]" />
      </div>

      <motion.div className="absolute inset-0" style={{ y: sceneY, opacity: sceneOpacity }}>
        <HeroScene />
      </motion.div>

      {/* rotating red asterisk, top right — the magazine signature */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.7, ease: EASE }}
        className="absolute right-6 top-24 z-10 hidden animate-spin-slow font-serif text-6xl leading-none text-accent md:block lg:right-12 lg:text-8xl"
      >
        ✱
      </motion.span>

      {/* vertical edition label */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute left-5 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-ink-faint [writing-mode:vertical-rl] lg:block"
      >
        Portfolio — Edition 2026
      </motion.span>

      <motion.div
        style={{ x: tx, y: ty }}
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-24 md:px-10"
      >
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
          {/* corner roles, like a masthead */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="mb-4 flex items-center justify-between font-display text-xs uppercase tracking-[0.2em] text-accent md:text-sm"
          >
            <span>Full-Stack Developer</span>
            <span className="hidden font-mono text-[10px] tracking-[0.3em] text-ink-faint sm:block">
              EST. 3+ YEARS IN PRODUCTION
            </span>
            <span>AI Automation Engineer</span>
          </motion.div>

          {/* poster headline */}
          <h1 data-cat-perch className="text-center font-display uppercase leading-none">
            <span className="block text-[clamp(4rem,14vw,12rem)] text-accent">
              <SplitWords text="Shubham" delay={0.15} stagger={0.08} />
            </span>
            <span className="mt-1 block text-[clamp(4rem,14vw,12rem)] text-ink md:mt-2">
              <SplitWords text="Gupta" delay={0.35} stagger={0.08} />
            </span>
          </h1>

          {/* serif flourish under the headline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
            className="mt-6 text-center font-serif text-2xl italic text-ink-soft md:mt-8 md:text-4xl"
          >
            building production systems that{" "}
            <span className="text-accent">eliminate manual work</span>
          </motion.p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
        style={{ opacity: copyOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-12 md:px-10"
      >
        <div className="grid grid-cols-2 gap-6 border-t-2 border-ink/80 pt-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-start gap-3">
              <span className="mt-1 font-mono text-[10px] text-accent">0{i + 1}</span>
              <div>
                <div className="font-display text-4xl leading-none text-ink md:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-xs leading-snug text-ink-soft md:text-sm">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.button
        onClick={() => scrollToId("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 right-6 z-10 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft md:flex"
        aria-label="Scroll to about section"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="size-3.5" />
        </motion.span>
      </motion.button>
    </section>
  )
}
