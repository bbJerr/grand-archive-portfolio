import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

function returnToTop() {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
  document.getElementById('main').focus({ preventScroll: true })
}

/**
 * Appears once a page has been scrolled past its first screen. It is the last
 * thing in <main> and sticks to its edge, so it never covers the footer.
 */
export default function BackToTop() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="pointer-events-none sticky bottom-0 z-30 h-0">
      <button
        type="button"
        onClick={returnToTop}
        data-shown={shown}
        className="lozenge absolute right-5 bottom-6 grid size-12 cursor-pointer place-items-center text-ivory md:right-8 md:bottom-8"
      >
        <ArrowUp aria-hidden="true" className="relative size-5" />
        <span className="sr-only">Back to top</span>
      </button>
    </div>
  )
}
