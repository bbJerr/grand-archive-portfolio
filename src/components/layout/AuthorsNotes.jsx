import { X } from 'lucide-react'
import roseSpray from '../../assets/images/rose-spray.svg'
import { authorsNotes } from '../../data/authorsNotes'
import { useRoses } from '../../hooks/useRoses'
import { roseNotes } from '../../data/secrets'
import Guardian from '../secrets/Guardian'
import RoseMark from '../secrets/RoseMark'

const PETALS = [
  { '--x': '12%', '--size': '16px', '--duration': '11s', '--delay': '0s' },
  { '--x': '30%', '--size': '12px', '--duration': '14s', '--delay': '3s' },
  { '--x': '58%', '--size': '18px', '--duration': '12s', '--delay': '1.200s' },
  { '--x': '78%', '--size': '13px', '--duration': '15s', '--delay': '5s' },
  { '--x': '94%', '--size': '16px', '--duration': '13s', '--delay': '2.200s' },
]

/** The easter egg: a loose leaf, opened through `ref.current.showModal()`. */
export default function AuthorsNotes({ ref }) {
  const { greeting, paragraphs, trivia, closing, signature, lastPage } = authorsNotes
  const { found } = useRoses()
  const roses = Object.keys(roseNotes)
  return (
    <dialog
      ref={ref}
      aria-labelledby="authors-notes"
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="notes-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-x-hidden overflow-y-auto bg-ink/75 p-4 text-navy sm:p-8"
    >
      {PETALS.map((style) => (
        <span key={style['--x']} aria-hidden="true" className="petal pointer-events-none" style={style} />
      ))}
      <article className="notes-leaf relative mx-auto max-w-xl bg-vellum px-7 pt-10 pb-12 shadow-[inset_0_0_0_9px_#fbf8f1,inset_0_0_0_10px_#b49a68,0_30px_60px_-20px_rgb(10_18_28/0.8)] sm:px-14 sm:pt-14">
        <button
          type="button"
          onClick={(event) => event.currentTarget.closest('dialog').close()}
          className="absolute top-4 right-4 grid size-12 cursor-pointer place-items-center hover:text-mocha"
        >
          <X aria-hidden="true" />
          <span className="sr-only">Close the notes</span>
        </button>

        <h2 id="authors-notes" className="pr-10 text-[clamp(2.4rem,1.9rem+2.2vw,3.4rem)] leading-none font-medium italic">
          Author’s Notes
        </h2>
        <p className="mt-7 font-display text-2xl italic">{greeting}</p>
        {paragraphs.map((text) => (
          <p key={text} className="mt-3">
            {text}
          </p>
        ))}
        <ul className="mt-6 space-y-2.5 border-y border-gold/60 py-6">
          {trivia.map((text) => (
            <li key={text} className="relative pl-6">
              <span aria-hidden="true" className="absolute top-[0.65em] left-0 size-[7px] rotate-45 bg-gold" />
              {text}
            </li>
          ))}
        </ul>
        <p className="mt-6">{closing}</p>
        <p className="mt-2 font-display text-4xl italic">{signature}</p>
        <img src={roseSpray} alt="" loading="lazy" className="pointer-events-none absolute right-7 bottom-7 w-28 sm:right-10 sm:bottom-9 sm:w-40" />
      </article>
      {found.length === roses.length && (
        <article className="notes-leaf relative mx-auto mt-6 max-w-xl bg-vellum px-7 pt-10 pb-12 text-center shadow-[inset_0_0_0_9px_#fbf8f1,inset_0_0_0_10px_#b49a68,0_30px_60px_-20px_rgb(10_18_28/0.8)] sm:px-14">
          <h2 className="text-4xl leading-none font-medium italic">{lastPage.title}</h2>
          <Guardian asleep className="mx-auto mt-4 w-56" />
          <p className="flex justify-center gap-3" aria-hidden="true">
            {roses.map((id) => (
              <RoseMark key={id} found className="size-7" />
            ))}
          </p>
          <p className="mt-5">{lastPage.text}</p>
        </article>
      )}
    </dialog>
  )
}
