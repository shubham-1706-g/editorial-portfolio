import { motion } from "motion/react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { TiltCard } from "@/components/tilt-card"
import { Watermark } from "@/components/watermark"
import { babajiProjects } from "@/data/portfolio"

export function Experience() {
  return (
    <section
      id="experience"
      data-cat-surface="night"
      className="relative overflow-hidden bg-night text-paper"
    >
      <div className="bg-dots-dark absolute inset-0" aria-hidden />
      <Watermark text="Work" dark className="-left-6 top-10" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading
          index="02"
          kicker="Experience"
          title="The work"
          flourish="nine systems in production"
          dark
        />

        <Reveal className="mb-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-l-2 border-accent-bright pl-5">
            <div>
              <h3 className="font-serif text-3xl italic text-paper">
                Babaji Shivram Clearing &amp; Carriers
              </h3>
              <p className="mt-1 text-sm text-paper/55">
                Full-Stack Developer &amp; AI Automation Engineer
              </p>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent-bright">
              3+ years · 2023 — present
            </span>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {babajiProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-paper/10 bg-paper/[0.04] p-6 backdrop-blur-sm transition-colors duration-500 hover:border-accent-bright/50 hover:bg-paper/[0.07]">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-5 font-display text-7xl text-paper/[0.06] transition-colors duration-500 group-hover:text-accent-bright/15"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="font-display text-xl uppercase tracking-wide text-paper">
                  {project.title}
                </h4>
                <p className="mt-1 font-serif text-base italic text-accent-bright">
                  {project.subtitle.toLowerCase()}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/60">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-paper/15 px-2.5 py-0.5 font-mono text-[10px] text-paper/55"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-4 border-t border-paper/10 pt-3 text-xs font-medium text-paper/90">
                  <span className="text-accent-bright">↳</span> {project.impact}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
