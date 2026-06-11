import { useEffect, useState } from "react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { applyTheme, THEMES } from "@/lib/theme"

type Stage = "count" | "choose" | "exit"

/**
 * Opening curtain: ink screen with a 0→100 counter; at 100 it asks the
 * visitor to pick an edition (theme), then sweeps up to reveal the page.
 * `onReveal` fires when the sweep starts (mount the page under it),
 * `onComplete` when it has fully left the viewport.
 */
export function Preloader({
  onReveal,
  onComplete,
}: {
  onReveal: () => void
  onComplete: () => void
}) {
  const progress = useMotionValue(0)
  const display = useTransform(progress, (v) => String(Math.round(v)).padStart(3, "0"))
  const [stage, setStage] = useState<Stage>("count")

  useEffect(() => {
    const controls = animate(progress, 100, {
      duration: 1.7,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => setStage("choose"),
    })
    return () => controls.stop()
  }, [progress])

  useEffect(() => {
    if (stage === "exit") onReveal()
  }, [stage, onReveal])

  const pick = (theme: (typeof THEMES)[number]) => {
    applyTheme(theme.id)
    setStage("exit")
  }

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex flex-col justify-between bg-night px-6 py-8 md:px-12"
      animate={stage === "exit" ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => stage === "exit" && onComplete()}
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40">
        <span>Portfolio</span>
        <span>© 2026</span>
      </div>

      <div className="flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl uppercase tracking-tight text-paper md:text-7xl"
        >
          Shubham <span className="text-accent-bright">Gupta</span>
        </motion.p>

        {stage === "count" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-4 font-serif text-lg italic text-paper/70"
          >
            systems that run themselves ✱
          </motion.p>
        )}

        {stage !== "count" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-center"
          >
            <p className="font-serif text-lg italic text-paper/70">
              choose your edition ✱
            </p>
            <div className="mt-6 flex items-start gap-10">
              {THEMES.map((theme, i) => (
                <motion.button
                  key={theme.id}
                  onClick={() => pick(theme)}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  className="group flex flex-col items-center gap-3"
                >
                  <span
                    className="grid size-20 place-items-center rounded-full border-2 border-paper/20 font-serif text-3xl text-paper transition-colors duration-300 group-hover:border-paper/60 md:size-24 md:text-4xl"
                    style={{ backgroundColor: theme.swatch }}
                    aria-hidden
                  >
                    ✱
                  </span>
                  <span className="font-display text-sm uppercase tracking-[0.2em] text-paper">
                    {theme.label}
                  </span>
                  <span className="-mt-2 font-serif text-sm italic text-paper/50">
                    {theme.tagline}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <div className="flex items-end justify-between">
        <div className="h-px w-24 bg-paper/20" />
        <motion.span className="font-display text-6xl leading-none text-accent-bright md:text-8xl">
          {display}
        </motion.span>
      </div>
    </motion.div>
  )
}
