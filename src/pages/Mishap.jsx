import Room from './Room'

/** Catches anything that breaks while a page loads or renders. */
export default function Mishap() {
  return (
    <main>
      <Room
        name="An Ink Spill"
        plain="Something went wrong"
        message="This page could not be opened. Loading it again usually helps."
        action={
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="bound min-h-13 cursor-pointer bg-navy px-8 py-3 font-label text-[0.95rem] tracking-[0.06em] text-ivory hover:bg-ink"
          >
            Load the page again
          </button>
        }
      />
    </main>
  )
}
