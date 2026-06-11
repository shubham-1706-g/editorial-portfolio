import Lenis from "lenis"

let lenis: Lenis | null = null

export function initLenis() {
  if (lenis) return lenis
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
  const raf = (time: number) => {
    lenis?.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)
  return lenis
}

export function scrollToId(id: string) {
  if (lenis) lenis.scrollTo(`#${id}`, { offset: -72, duration: 1.4 })
  else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}
