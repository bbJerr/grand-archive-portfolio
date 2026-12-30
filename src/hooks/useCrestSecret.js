import { useRef } from 'react'

const PRESSES = 5
const PAUSE = 1500

/** Calls `onFound` after five presses in a row. A long pause starts the count again. */
export function useCrestSecret(onFound) {
  const count = useRef(0)
  const last = useRef(0)

  return (event) => {
    count.current = event.timeStamp - last.current < PAUSE ? count.current + 1 : 1
    last.current = event.timeStamp

    // From the second press the crest sways a little more each time.
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (count.current > 1 && !calm) {
      const sway = count.current * 2.5
      event.currentTarget
        .querySelector('svg')
        .animate({ rotate: ['0deg', `${-sway}deg`, `${sway * 0.7}deg`, '0deg'] }, { duration: 450, easing: 'ease-out' })
    }

    if (count.current === PRESSES) {
      count.current = 0
      onFound()
    }
  }
}
