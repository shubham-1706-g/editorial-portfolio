import { Reveal, SplitWords } from "@/components/reveal"
import { cn } from "@/lib/utils"

/**
 * Magazine section heading: numbered kicker rule, a huge condensed poster
 * title in crimson, and a lowercase serif-italic flourish trailing it —
 * plus the signature red asterisk.
 */
export function SectionHeading({
  index,
  kicker,
  title,
  flourish,
  dark = false,
  className,
}: {
  index: string
  kicker: string
  title: string
  flourish?: string
  dark?: boolean
  className?: string
}) {
  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <Reveal>
        <div className="mb-5 flex items-center gap-4">
          <span className={cn("font-mono text-xs", dark ? "text-accent-bright" : "text-accent")}>
            {index}
          </span>
          <span className={cn("h-px w-12", dark ? "bg-paper/25" : "bg-ink/25")} />
          <span
            className={cn(
              "font-mono text-xs uppercase tracking-[0.25em]",
              dark ? "text-paper/50" : "text-ink-soft"
            )}
          >
            {kicker}
          </span>
        </div>
      </Reveal>
      <h2 data-cat-perch className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
        <span
          className={cn(
            "font-display text-5xl uppercase leading-[0.95] tracking-tight md:text-7xl",
            dark ? "text-paper" : "text-accent"
          )}
        >
          <SplitWords text={title} />
        </span>
        {flourish && (
          <span
            className={cn(
              "font-serif text-2xl italic md:text-3xl",
              dark ? "text-accent-bright" : "text-ink-soft"
            )}
          >
            <SplitWords text={flourish} delay={0.25} />
          </span>
        )}
        <span
          aria-hidden
          className={cn(
            "self-start font-serif text-2xl md:text-3xl",
            dark ? "text-accent-bright" : "text-accent"
          )}
        >
          ✱
        </span>
      </h2>
    </div>
  )
}
