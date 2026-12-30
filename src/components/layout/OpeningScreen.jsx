import HouseCrest from '../common/HouseCrest'

/** Shown only while the first page is being fetched. */
export default function OpeningScreen() {
  return (
    <div role="status" className="grid min-h-svh place-items-center bg-ivory">
      <HouseCrest className="opening-crest h-40 w-auto" />
      <span className="sr-only">Opening the archives</span>
    </div>
  )
}
