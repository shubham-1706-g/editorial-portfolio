import { motion } from "motion/react"
import { SectionHeading } from "@/components/section-heading"
import { Marquee } from "@/components/marquee"
import { marqueeSkills, skillGroups } from "@/data/portfolio"

function MarqueeItem({ label, serif }: { label: string; serif: boolean }) {
  return (
    <span className="flex items-center gap-12">
      {serif ? (
        <span className="font-serif text-3xl italic text-accent md:text-4xl">
          {label.toLowerCase()}
        </span>
      ) : (
        <span className="font-display text-3xl uppercase tracking-wide text-ink md:text-4xl">
          {label}
        </span>
      )}
      <span className="font-serif text-lg text-accent" aria-hidden>
        ✱
      </span>
    </span>
  )
}

export function Skills() {
  const half = Math.ceil(marqueeSkills.length / 2)

  return (
    <section id="skills" className="relative border-y-2 border-ink/80 bg-cream/50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading index="04" kicker="Capabilities" title="Toolbox" flourish="what I reach for" />
      </div>

      <div className="relative space-y-5 py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Marquee>
          {marqueeSkills.slice(0, half).map((s, i) => (
            <MarqueeItem key={s} label={s} serif={i % 2 === 1} />
          ))}
        </Marquee>
        <Marquee reverse>
          {marqueeSkills.slice(half).map((s, i) => (
            <MarqueeItem key={s} label={s} serif={i % 2 === 0} />
          ))}
        </Marquee>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl gap-x-10 gap-y-10 px-6 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="border-t-2 border-ink/80 pt-4"
          >
            <p className="mb-4 flex items-baseline justify-between gap-3">
              <span className="font-display text-sm uppercase tracking-[0.15em] text-accent">
                {group.label}
              </span>
              <span className="font-mono text-[10px] text-ink-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
            </p>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="text-sm text-ink-soft transition-colors hover:text-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
