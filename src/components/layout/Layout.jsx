import { MotionConfig } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { useCrestSecret } from '../../hooks/useCrestSecret'
import AuthorsNotes from './AuthorsNotes'
import BackToTop from './BackToTop'
import Footer from './Footer'
import Navbar from './Navbar'
import PageTransition from './PageTransition'

export default function Layout() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const lastPath = useRef(pathname)
  const notes = useRef(null)
  const pressCrest = useCrestSecret(() => notes.current.showModal())

  // Move focus to the new page so keyboard and screen reader users follow along.
  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-24 bg-navy px-5 py-3 font-label text-ivory focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar onCrestPress={pressCrest} />
      <main id="main" ref={main} tabIndex={-1}>
        <PageTransition key={pathname}>
          <Outlet />
        </PageTransition>
        <BackToTop />
      </main>
      <Footer onCrestPress={pressCrest} />
      <AuthorsNotes ref={notes} />
      <ScrollRestoration />
    </MotionConfig>
  )
}
