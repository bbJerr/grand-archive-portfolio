import { Link } from 'react-router'
import { shelfNames } from '../../data/projects'
import ProjectBook from './ProjectBook'

const SPINES = [
  [30, 86, '#566b5e'],
  [22, 74, '#d9cbb0'],
  [38, 92, '#7f515d'],
  [26, 80, '#5f7890'],
  [20, 70, '#c9b489'],
  [34, 88, '#77645a'],
  [24, 78, '#a87680'],
]

/** Decorative volumes that finish a row, so the shelf never ends in mid-air. */
function ShelfEnd({ className }) {
  return (
    <li aria-hidden="true" className={`grid grid-rows-subgrid row-span-2 ${className}`}>
      <div className="flex items-end justify-center gap-px border-b-12 border-[#c3a974] bg-navy px-8 pt-10">
        {SPINES.map(([width, height, color]) => (
          <span
            key={color}
            className="relative shrink rounded-t-xs shadow-[inset_5px_0_6px_rgb(0_0_0/0.25),inset_-3px_0_5px_rgb(0_0_0/0.2)]"
            style={{ width, height: `${height}%`, background: color }}
          >
            <span className="absolute inset-x-0 top-[12%] h-3 border-y border-gilt/80" />
            <span className="absolute inset-x-0 bottom-[12%] h-3 border-y border-gilt/80" />
          </span>
        ))}
      </div>
    </li>
  )
}

function Volume({ project }) {
  const { slug, title, summary, technologies } = project
  return (
    <li className="volume relative row-span-2 grid grid-rows-subgrid">
      <div className="border-b-12 border-[#c3a974] bg-[radial-gradient(ellipse_at_50%_40%,#43607d,#263b52_75%)] px-[21%] pt-10 shadow-[0_10px_14px_-6px_rgb(38_59_82/0.45)]">
        <ProjectBook title={title} cover={project.cover} />
      </div>
      <article className="px-6 pt-7 pb-14">
        <h2 className="text-[1.75rem] leading-tight font-semibold">
          <Link to={`/projects/${slug}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h2>
        <p className="font-label text-mocha">{shelfNames(project)}</p>
        <p className="mt-3">{summary}</p>
        <p className="mt-3 font-label text-[0.95rem] text-mocha">
          <span className="sr-only">Technologies: </span>
          {technologies.join(', ')}
        </p>
      </article>
    </li>
  )
}

export default function ProjectGrid({ projects }) {
  const lastOfTwo = projects.length % 2 === 1
  const missingOfThree = (3 - (projects.length % 3)) % 3
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Volume key={project.slug} project={project} />
      ))}
      {lastOfTwo && <ShelfEnd className="hidden sm:max-lg:grid" />}
      {Array.from({ length: missingOfThree }, (_, i) => (
        <ShelfEnd key={i} className="hidden lg:grid" />
      ))}
    </ul>
  )
}
