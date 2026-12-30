import * as m from 'motion/react-client'

/** Fades content in the first time it scrolls into view. */
export default function Reveal({ delay = 0, className, children }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 0.8, 0.3, 1] }}
    >
      {children}
    </m.div>
  )
}
