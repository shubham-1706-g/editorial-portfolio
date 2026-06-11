import { motion } from "motion/react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal, ScrollWords } from "@/components/reveal"
import { Watermark } from "@/components/watermark"
import { approach, currentFocus, profile } from "@/data/portfolio"

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <Watermark text="About" className="-right-8 top-6" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading index="01" kicker="Who I am" title="About me" flourish="the short version" />

        <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr]">
          <ScrollWords
            text={profile.about}
            className="font-serif text-2xl leading-snug text-ink md:text-[2.4rem] md:leading-[1.25]"
          />

          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-2xl bg-night p-7 text-paper">
              <span
                aria-hidden
                className="absolute -right-4 -top-6 font-serif text-8xl text-accent-bright/20"
              >
                ✱
              </span>
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.25em] text-accent-bright">
                Currently building
              </p>
              <ul className="space-y-3.5">
                {currentFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-paper/75">
                    <span className="mt-0.5 text-accent-bright" aria-hidden>
                      ✱
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-paper/15 pt-4 font-serif text-lg italic text-paper/85">
                "A system isn't done until it's quietly running without me."
              </p>
            </div>
          </Reveal>
        </div>

        {/* editorial numbered process rows */}
        <div className="mt-20">
          <Reveal>
            <p className="mb-2 font-serif text-xl italic text-ink-soft">
              the method <span className="text-accent">✱</span>
            </p>
          </Reveal>
          {approach.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group grid items-baseline gap-2 border-t-2 border-ink/80 py-6 transition-colors duration-500 hover:bg-cream/60 md:grid-cols-[110px_1fr_1.4fr] md:gap-8 md:py-7"
            >
              <span className="font-display text-3xl text-accent md:text-4xl">{item.step}</span>
              <h3 className="font-display text-xl uppercase tracking-wide text-ink md:text-2xl">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft md:justify-self-end md:text-right">
                {item.description}
              </p>
            </motion.div>
          ))}
          <div className="border-t-2 border-ink/80" />
        </div>
      </div>
    </section>
  )
}
