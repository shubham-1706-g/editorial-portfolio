import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { Magnetic } from "@/components/magnetic"
import { Button } from "@/components/ui/button"
import { scrollToId } from "@/lib/scroll"
import { cn } from "@/lib/utils"

const LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Work" },
  { id: "consulting", label: "Case Study" },
  { id: "skills", label: "Toolbox" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b-2 border-ink/80 bg-paper/85 backdrop-blur-xl"
          : "border-b-2 border-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-baseline gap-1.5 font-display text-xl uppercase tracking-wide"
        >
          <span className="text-accent" aria-hidden>
            ✱
          </span>
          Shubham<span className="text-accent">G.</span>
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link, i) => (
            <button
              key={link.id}
              onClick={() => scrollToId(link.id)}
              className="group relative font-mono text-xs uppercase tracking-[0.15em] text-ink-soft transition-colors hover:text-ink"
            >
              <span className="mr-1.5 text-[10px] text-accent">0{i + 1}</span>
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        <Magnetic strength={0.25}>
          <Button size="sm" variant="accent" onClick={() => scrollToId("contact")}>
            Get in touch
          </Button>
        </Magnetic>
      </nav>
    </motion.header>
  )
}
