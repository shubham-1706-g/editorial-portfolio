import { useEffect, useRef } from "react"
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react"

/** Number that counts up from 0 the first time it scrolls into view. */
export function Counter({
  value,
  suffix = "",
  className,
}: {
  value: number
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const raw = useMotionValue(0)
  const spring = useSpring(raw, { stiffness: 60, damping: 18 })
  const display = useTransform(spring, (v) => `${Math.round(v)}${suffix}`)

  useEffect(() => {
    if (inView) raw.set(value)
  }, [inView, raw, value])

  return <motion.span ref={ref} className={className}>{display}</motion.span>
}
