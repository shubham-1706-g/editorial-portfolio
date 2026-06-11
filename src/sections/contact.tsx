import { ArrowUpRight, Mail } from "lucide-react"
import { Magnetic } from "@/components/magnetic"
import { Reveal, SplitWords } from "@/components/reveal"
import { Watermark } from "@/components/watermark"
import { profile } from "@/data/portfolio"

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.66.41.36.78 1.06.78 2.14 0 1.54-.02 2.79-.02 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

export function Contact() {
  return (
    <section
      id="contact"
      data-cat-surface="accent"
      className="relative overflow-hidden bg-accent text-paper"
    >
      <Watermark text="Contact" className="text-stroke-paper -right-10 bottom-2" />

      <div className="relative mx-auto flex min-h-[85svh] max-w-7xl flex-col justify-center px-6 py-24 md:px-10">
        <Reveal>
          <p className="mb-6 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.3em] text-paper/70">
            <span>05</span>
            <span className="h-px w-12 bg-paper/40" />
            Contact ✱ open for work
          </p>
        </Reveal>

        <h2 data-cat-perch className="max-w-5xl">
          <span className="block font-display text-[clamp(3rem,10vw,8rem)] uppercase leading-[0.9] tracking-tight">
            <SplitWords text="Let's build" />
          </span>
          <span className="block font-serif text-[clamp(2.2rem,7vw,5.5rem)] italic leading-[1.05] text-night">
            <SplitWords text="something that runs itself." delay={0.25} />
          </span>
        </h2>

        <Reveal delay={0.3} className="mt-12">
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-3 rounded-full bg-night px-7 py-4 text-sm font-medium text-paper transition-colors duration-300 hover:bg-paper hover:text-night"
              >
                <Mail className="size-4" />
                {profile.email}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid size-13 place-items-center rounded-full border-2 border-paper/40 text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-accent"
              >
                <GithubIcon className="size-5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid size-13 place-items-center rounded-full border-2 border-paper/40 text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-accent"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-paper/30 pt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70">
          <span>© 2026 {profile.name}</span>
          <span className="flex items-center gap-2">
            <span aria-hidden>✱</span>
            React · Three.js · Motion
          </span>
        </footer>
      </div>
    </section>
  )
}
