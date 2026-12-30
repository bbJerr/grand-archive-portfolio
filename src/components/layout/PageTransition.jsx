import * as m from 'motion/react-client'

/** Eases each page in. Keyed by path so it replays on navigation. */
export default function PageTransition({ children }) {
  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  )
}
