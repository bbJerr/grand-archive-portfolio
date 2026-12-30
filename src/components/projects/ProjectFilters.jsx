import { Search } from 'lucide-react'
import { shelves } from '../../data/projects'

const OPTIONS = [{ id: '', name: 'All' }, ...shelves]

export default function ProjectFilters({ shelf, query, onShelf, onQuery }) {
  return (
    <div role="search" aria-label="Projects" className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <fieldset>
        <legend className="mb-2 font-label text-mocha">Shelf</legend>
        <div className="flex flex-wrap gap-x-7 gap-y-1">
          {OPTIONS.map(({ id, name }) => (
            <label key={name} className="cursor-pointer">
              <input
                type="radio"
                name="shelf"
                value={id}
                checked={shelf === id}
                onChange={() => onShelf(id)}
                className="peer sr-only"
              />
              <span className="flex min-h-11 items-center border-b-2 border-transparent font-display text-[1.4rem] font-semibold transition-colors peer-checked:border-gold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-navy hover:border-gold/50">
                {name}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block w-full sm:w-80">
        <span className="mb-2 block font-label text-mocha">Search by title or technology</span>
        <span className="relative block">
          <Search aria-hidden="true" className="absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-mocha" />
          <input
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            className="h-12 w-full border border-mocha bg-vellum pr-3 pl-11 font-label"
          />
        </span>
      </label>
    </div>
  )
}
