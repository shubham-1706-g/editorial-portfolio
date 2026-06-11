import { type ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Infinite horizontal marquee; content is duplicated for the seamless loop. */
export function Marquee({
  children,
  reverse = false,
  className,
}: {
  children: ReactNode
  reverse?: boolean
  className?: string
}) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max items-center gap-12",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        <div className="flex shrink-0 items-center gap-12">{children}</div>
        <div className="flex shrink-0 items-center gap-12" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
