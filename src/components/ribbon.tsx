import { Marquee } from "@/components/marquee"

const ITEMS = [
  "Full-Stack Development",
  "AI Automation",
  "Document Intelligence",
  "Cloud Migrations",
  "Database Optimization",
  "Enterprise Platforms",
]

/** Slightly tilted crimson ribbon with a scrolling list of disciplines. */
export function Ribbon() {
  return (
    <div className="relative z-20 -my-5 -rotate-[1.2deg] scale-[1.02] border-y border-night/20 bg-accent py-3.5 shadow-[0_18px_40px_-20px_rgb(20_18_14/0.5)]">
      <Marquee>
        {ITEMS.map((item) => (
          <span key={item} className="flex items-center gap-12">
            <span className="font-serif text-xl italic text-paper md:text-2xl">{item}</span>
            <span className="text-sm text-paper/80" aria-hidden>
              ✱
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  )
}
