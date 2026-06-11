import { cn } from "@/lib/utils"

/** Giant outlined word floating behind a section, editorial-magazine style. */
export function Watermark({
  text,
  dark = false,
  className,
}: {
  text: string
  dark?: boolean
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute select-none font-display text-[20vw] font-bold uppercase leading-none tracking-tighter",
        dark ? "text-stroke-cream" : "text-stroke-faint",
        className
      )}
    >
      {text}
    </span>
  )
}
