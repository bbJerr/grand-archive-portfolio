import { X } from 'lucide-react'
import { roseNotes } from '../../data/secrets'
import { useRoses } from '../../hooks/useRoses'
import RoseMark from './RoseMark'

const ROSES = Object.keys(roseNotes)

/** A rose hidden on a page. `className` places it within a relative parent. */
export default function GoldenRose({ id, className }) {
  const { found, pick } = useRoses()
  const isFound = found.includes(id)
  const note = `rose-${id}`

  return (
    <>
      <button
        type="button"
        popoverTarget={note}
        onClick={() => pick(id)}
        className={`absolute z-10 grid size-11 cursor-pointer place-items-center transition-[scale] duration-300 hover:scale-125 ${className}`}
      >
        <RoseMark found={isFound} className="size-6" />
        <span className="sr-only">{isFound ? 'A golden rose, found' : 'A golden rose'}</span>
      </button>

      <div
        id={note}
        popover="auto"
        onToggle={(event) => event.newState === 'open' && event.currentTarget.querySelector('button').focus()}
        role="dialog"
        aria-label="A golden rose"
        className="rose-note letter m-auto w-[min(24rem,calc(100vw-2rem))] bg-vellum px-9 pt-10 pb-9 text-center text-navy"
      >
        <button
          type="button"
          popoverTarget={note}
          popoverTargetAction="hide"
          className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center hover:text-mocha"
        >
          <X aria-hidden="true" className="size-5" />
          <span className="sr-only">Close</span>
        </button>
        <RoseMark found className="mx-auto size-14" />
        <p className="mt-4 font-display text-[1.7rem] leading-snug font-semibold text-balance italic">{roseNotes[id]}</p>
        <div className="mt-6 flex justify-center gap-2" aria-hidden="true">
          {ROSES.map((rose) => (
            <RoseMark key={rose} found={found.includes(rose)} className={`size-5 ${found.includes(rose) ? '' : 'opacity-35'}`} />
          ))}
        </div>
        <p className="mt-2 font-label text-mocha">
          {found.length} of {ROSES.length} golden roses found
        </p>
        {found.length === ROSES.length && (
          <p className="mt-4 border-t border-gold/60 pt-4">
            That is all of them. Press the family crest five times, quickly. There is a new page at the back.
          </p>
        )}
      </div>
    </>
  )
}
