import { useCallback, useEffect, useState } from "react"
import { CatCompanion } from "@/components/cat/cat-companion"
import { FoodTray } from "@/components/cat/food"
import { Cursor } from "@/components/cursor"
import { Preloader } from "@/components/preloader"
import { Ribbon } from "@/components/ribbon"
import { ScrollProgress } from "@/components/scroll-progress"
import { initLenis } from "@/lib/scroll"
import { Nav } from "@/sections/nav"
import { Hero } from "@/sections/hero"
import { About } from "@/sections/about"
import { Experience } from "@/sections/experience"
import { Consulting } from "@/sections/consulting"
import { Skills } from "@/sections/skills"
import { Contact } from "@/sections/contact"

export default function App() {
  // revealed: page mounts under the lifting curtain; loaded: curtain removed
  const [revealed, setRevealed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const onReveal = useCallback(() => setRevealed(true), [])
  const onComplete = useCallback(() => setLoaded(true), [])

  useEffect(() => {
    if (revealed) initLenis()
  }, [revealed])

  return (
    <>
      <Cursor />
      {!loaded && <Preloader onReveal={onReveal} onComplete={onComplete} />}
      {revealed && (
        <>
          <ScrollProgress />
          <CatCompanion />
          <FoodTray />
          <Nav />
          <main>
            <Hero />
            <Ribbon />
            <About />
            <Experience />
            <Consulting />
            <Skills />
            <Contact />
          </main>
        </>
      )}
    </>
  )
}
