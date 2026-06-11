import { motion } from "motion/react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { Watermark } from "@/components/watermark"
import { freelance } from "@/data/portfolio"

export function Consulting() {
  return (
    <section id="consulting" className="relative overflow-hidden py-24 md:py-32">
      <Watermark text="Scale" className="-right-10 bottom-0" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          index="03"
          kicker="Consulting"
          title="Case study"
          flourish="from 200ms to 24ms"
        />

        <Reveal className="mb-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-l-2 border-accent pl-5">
            <div>
              <h3 className="font-serif text-3xl italic text-ink">{freelance.client}</h3>
              <p className="mt-1 text-sm text-ink-soft">
                {freelance.role} — {freelance.scope}
              </p>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              {freelance.timeline} · {freelance.context}
            </span>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {freelance.phases.map((phase, i) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border-2 border-ink/80 bg-paper p-7 transition-colors duration-500 hover:bg-cream/70"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  Phase {phase.phase}
                </span>
                <span
                  aria-hidden
                  className="font-serif text-xl text-accent transition-transform duration-700 group-hover:rotate-180"
                >
                  ✱
                </span>
              </div>
              <h4 className="mt-5 font-display text-2xl uppercase tracking-wide text-ink">
                {phase.title}
              </h4>
              <p className="mt-3 min-h-16 text-sm leading-relaxed text-ink-soft">
                {phase.description}
              </p>
              <div className="mt-6 border-t-2 border-ink/80 pt-5">
                <p className="font-display text-4xl leading-none text-accent">{phase.metric}</p>
                <p className="mt-2 font-serif text-base italic text-ink-soft">
                  {phase.detail.toLowerCase()}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
