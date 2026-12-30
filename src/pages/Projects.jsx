import { useSearchParams } from 'react-router'
import library from '../assets/images/library.svg'
import MinorWorks from '../components/projects/MinorWorks'
import ProjectFilters from '../components/projects/ProjectFilters'
import ProjectGrid from '../components/projects/ProjectGrid'
import { minorWorks, projects, shelves } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'

function matches(project, shelf, query) {
  if (shelf && !project.shelves.includes(shelf)) return false
  const text = [project.title, project.summary, ...project.technologies].join(' ').toLowerCase()
  return query.toLowerCase().split(/\s+/).every((word) => text.includes(word))
}

export default function Projects() {
  usePageMeta(
    'Royal Library / Projects',
    'Projects by Jerra Kirsten Javier: web applications, business tools, and academic work.',
  )

  // Filters live in the address, so a view can be shared and survives going back.
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const requested = params.get('shelf') ?? ''
  const shelf = shelves.some(({ id }) => id === requested) ? requested : ''
  const search = (list) => list.filter((project) => matches(project, shelf, query.trim()))
  const found = search(projects)
  const minorFound = search(minorWorks)

  const update = (key, value, state) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true, state },
    )

  return (
    <>
      <header className="relative mt-20 grid h-[25rem] place-items-center overflow-hidden bg-ink sm:h-[30rem] 2xl:h-[36rem]">
        <img src={library} alt="" className="absolute inset-0 size-full object-cover object-[50%_70%]" />
        <h1 className="relative -mt-8 text-center text-[clamp(3.25rem,2.4rem+2.6vw,5.25rem)] leading-[0.88] font-semibold">
          Royal
          <br />
          Library
          <span className="mt-4 block font-label text-lg font-normal">Projects</span>
        </h1>
      </header>

      <section className="px-4 pt-14 pb-10 md:px-10" aria-label="Project gallery">
        <div className="mx-auto max-w-6xl">
          <ProjectFilters
            shelf={shelf}
            query={query}
            onShelf={(value) => update('shelf', value)}
            onQuery={(value) => update('q', value, { typing: true })}
          />
          <p role="status" className="mt-6 mb-6 font-label text-mocha">
            {found.length === 1 ? '1 volume' : `${found.length} volumes`}
            {minorFound.length > 0 && `, and ${minorFound.length} among the minor works`}
          </p>
          {found.length > 0 ? (
            <ProjectGrid projects={found} />
          ) : (
            <div className="border border-gold bg-vellum px-6 py-16 text-center">
              <p className="font-display text-3xl font-semibold">
                {minorFound.length > 0 ? 'Found among the minor works below' : 'No volume matches that search'}
              </p>
              <button
                type="button"
                onClick={() => setParams({}, { replace: true, preventScrollReset: true })}
                className="mt-4 min-h-11 cursor-pointer font-label underline decoration-gold underline-offset-4 hover:decoration-navy"
              >
                Show the whole library
              </button>
            </div>
          )}
        </div>
      </section>

      {minorFound.length > 0 && <MinorWorks works={minorFound} />}
    </>
  )
}
