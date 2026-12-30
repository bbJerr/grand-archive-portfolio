import { ArrowDown } from 'lucide-react'
import * as m from 'motion/react-client'
import ButtonLink from '../common/ButtonLink'
import Perch from '../secrets/Perch'
import EstateScene from './EstateScene'

const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: [0.22, 0.8, 0.3, 1] },
})

// Smooth only for this cue: a global rule would also animate page changes.
function scrollToIntroduction(event) {
  const target = document.getElementById('introduction')
  if (!target) return
  event.preventDefault()
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
}

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden landscape:min-h-[max(100svh,42rem)]">
      <EstateScene />

      {/* Sunlit haze that keeps the lettering legible over the sky */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_90%_52%_at_50%_30%,rgb(251_248_241/0.88),rgb(251_248_241/0.6)_55%,transparent)] landscape:bg-[radial-gradient(ellipse_50%_78%_at_18%_50%,rgb(251_248_241/0.94),rgb(251_248_241/0.7)_50%,transparent)]"
      />

      <div className="relative mx-auto flex w-full max-w-[90rem] grow px-5 pt-28 pb-24 portrait:justify-center portrait:text-center portrait:sm:pt-32 md:px-10 landscape:items-center">
        <div className="max-w-xl">
          <m.p {...rise(0.15)} className="font-label text-sm tracking-[0.18em] sm:text-base">
            WELCOME TO THE ESTATE OF
          </m.p>
          <m.h1
            {...rise(0.3)}
            className="mt-3 text-[clamp(3.25rem,2rem+4.6vw,6.25rem)] leading-[0.9] font-semibold tracking-[-0.02em]"
          >
            Jerra Kirsten <span className="block font-medium italic">Javier</span>
          </m.h1>
          <m.p {...rise(0.5)} className="mt-6 font-display text-2xl font-semibold sm:text-[1.7rem]">
            Software Developer &amp; Creator
          </m.p>
          <m.p {...rise(0.6)} className="mt-2 max-w-md portrait:mx-auto">
            Turning ideas into thoughtful digital experiences, one creation at a time.
          </m.p>
          <m.div
            {...rise(0.75)}
            className="mt-7 flex flex-wrap gap-3 portrait:justify-center sm:gap-4"
          >
            <ButtonLink to="/projects">Explore the Archives</ButtonLink>
            <ButtonLink to="/about" variant="paper">
              Discover My Story
            </ButtonLink>
          </m.div>
        </div>
      </div>

      <Perch name="terrace" className="terrace-rail right-[17%] portrait:hidden" />

      <a
        href="#introduction"
        onClick={scrollToIntroduction}
        className="absolute bottom-0 left-1/2 flex w-64 sm:w-72 -translate-x-1/2 flex-col items-center rounded-t-[50%_100%] bg-ivory pt-5 pb-1 font-label text-xs tracking-[0.12em]"
      >
        SCROLL TO EXPLORE THE HOUSE
        <ArrowDown aria-hidden="true" className="mt-1 size-4 motion-safe:animate-bounce" />
      </a>
    </section>
  )
}
