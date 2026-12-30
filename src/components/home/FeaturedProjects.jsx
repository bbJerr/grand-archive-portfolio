import { Link } from 'react-router'
import { featuredProjects, shelfNames } from '../../data/projects'
import { site } from '../../data/site'
import ButtonLink from '../common/ButtonLink'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import ProjectBook from '../projects/ProjectBook'

function Volume({ project }) {
  const { slug, title, summary, technologies } = project
  return (
    <article className="volume relative flex h-full flex-col">
      {/* Arched niche in the library wall */}
      <div className="rounded-t-[50%_38%] border border-b-0 border-gold/60 bg-[radial-gradient(ellipse_at_50%_35%,#4d6580,#30475f_60%,#22364b)] px-[17%] pt-[19%] shadow-[inset_0_14px_40px_rgb(12_22_34/0.55)]">
        <ProjectBook title={title} cover={project.cover} />
      </div>
      <div className="relative z-10 -mx-2 h-3 bg-[linear-gradient(#e3cd9a,#a38853)] shadow-[0_10px_16px_rgb(10_18_28/0.5)]" />

      <div className="flex grow flex-col pt-8">
        <h3 className="text-3xl leading-tight font-semibold">
          <Link to={`/projects/${slug}`} className="after:absolute after:inset-0 after:z-20">
            {title}
          </Link>
        </h3>
        <p className="mt-1 font-label text-gilt">{shelfNames(project)}</p>
        <p className="mt-3">{summary}</p>
        <p className="mt-3 font-label text-[0.95rem] text-pearl">
          <span className="sr-only">Technologies: </span>
          {technologies.join(', ')}
        </p>
        <p aria-hidden="true" className="mt-auto pt-5 font-display text-xl text-gilt italic underline decoration-gold/60 underline-offset-6">
          Open this volume
        </p>
      </div>
    </article>
  )
}

export default function FeaturedProjects() {
  return (
    <section className="on-navy border-y-4 border-double border-gold bg-navy px-6 py-20 text-ivory md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading lead={site.tagline}>Treasures of the Royal Library</SectionHeading>
        </Reveal>
        <ul className="mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-14">
          {featuredProjects.map((project, i) => (
            <li key={project.slug} className="mx-auto w-full max-w-sm">
              <Reveal delay={i * 0.12} className="h-full">
                <Volume project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-16 text-center">
          <ButtonLink to="/projects" variant="paper">
            Explore the Royal Library
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
