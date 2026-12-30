import { useEffect, useRef, useState } from 'react'
import { guardianLines } from '../../data/secrets'
import { useGuardianPost } from '../../hooks/useGuardianPost'
import Guardian from './Guardian'

function Cat({ side, className }) {
  const [line, setLine] = useState(null)
  const spot = useRef(null)

  // The bubble closes with Escape or a press anywhere else.
  useEffect(() => {
    if (!line) return
    const dismiss = (event) => {
      if (event.type === 'keydown' ? event.key === 'Escape' : !spot.current.contains(event.target)) setLine(null)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', dismiss)
    }
  }, [line])

  const speak = () => {
    const others = guardianLines.filter((other) => other !== line)
    setLine(others[Math.floor(Math.random() * others.length)])
  }

  return (
    <div ref={spot} className={`perch absolute z-20 ${className}`}>
      <button type="button" onClick={speak} className="block w-full cursor-pointer touch-manipulation">
        <Guardian className="w-full" />
        <span className="sr-only">A white cat, lazing about</span>
      </button>
      <p role="status" className={line ? `cat-bubble ${side}` : 'sr-only'}>
        {line}
      </p>
    </div>
  )
}

/** A ledge the Estate Guardian may be lying on. `className` sets where its edge is. */
export default function Perch({ name, className }) {
  return useGuardianPost() === name ? <Cat side={name === 'footer' ? 'left-0' : 'right-0'} className={className} /> : null
}
