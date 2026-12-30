import { MotionConfig } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import Footer from './Footer'
import Navbar from './Navbar'
import PageTransition from './PageTransition'

export default function Layout() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const lastPath = useRef(pathname)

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
      <Navbar />
      <main id="main" ref={main} tabIndex={-1}>
        <PageTransition key={pathname}>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <ScrollRestoration />
    </MotionConfig>
  )
}
