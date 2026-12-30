import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Fragment } from 'react'
import { Link, useParams } from 'react-router'
import FloralDivider from '../components/common/FloralDivider'
import Reveal from '../components/common/Reveal'
import ProjectBook from '../components/projects/ProjectBook'
import { plateSources } from '../data/plates'
import { projects, shelfNames } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

/** Lets a long one-word name wrap where its cover title breaks. */
function Name({ project }) {
  const { title, cover } = project
  if (!cover.title) return title
  return cover.title.split(' ').map((part) => (
    <Fragment key={part}>
      {part}
      <wbr />
    </Fragment>
  ))
}

function Passage({ title, children }) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="text-[2.1rem] leading-tight font-semibold">{title}</h2>
      <div className="mt-3 text-lg">{children}</div>
    </section>
  )
}

function Plate({ plate, title, eager }) {
  return (
    <figure>
      <div className="bg-[linear-gradient(135deg,#efdcae,#b49a68_30%,#8f7747_50%,#e3cd9a_70%,#a38853)] p-2 shadow-[0_24px_40px_-24px_rgb(38_59_82/0.7)]">
        <img
          {...plateSources(plate.id)}
          sizes="(min-width: 72rem) 46rem, 94vw"
          width="1200"
          height="744"
          loading={eager ? 'eager' : 'lazy'}
          alt={`${title}: ${plate.caption}`}
          className="aspect-[1200/744] w-full bg-pearl object-cover object-top"
        />
      </div>
      <figcaption className="mt-3 text-center font-display text-xl italic">{plate.caption}</figcaption>
    </figure>
  )
}

function OutwardLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="bound inline-flex min-h-13 items-center gap-2 bg-ivory px-7 py-3 font-label tracking-[0.04em] text-navy hover:bg-vellum"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

function Record({ project }) {
  const { date, credit, technologies } = project
  const entries = [
    ['Date', date],
    ['Made by', credit],
    ['Shelf', shelfNames(project)],
    ['Technologies', technologies.join(', ')],
  ].filter(([, value]) => value)
  return (
    <dl className="border border-gold bg-vellum px-7 py-3 shadow-[inset_0_0_0_5px_#fbf8f1,inset_0_0_0_6px_rgb(180_154_104/0.5)] lg:sticky lg:top-28">
      {entries.map(([term, value]) => (
        <div key={term} className="border-b border-gold/50 py-4 last:border-0">
          <dt className="font-label text-mocha">{term}</dt>
          <dd className="font-display text-[1.35rem] leading-snug font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function Volume({ project }) {
  const { title, summary, overview, motivation, features, contribution, live, repo, plates = [] } = project
  usePageMeta(`${title} / Projects`, summary)

  const at = projects.indexOf(project)
  const previous = projects.at(at - 1)
  const next = projects[(at + 1) % projects.length]

  return (
    <article>
      <header className="on-navy mt-20 bg-[radial-gradient(ellipse_70%_90%_at_24%_60%,#3f5b77,#263b52_70%)] text-ivory">
        <div className="mx-auto grid max-w-6xl items-end gap-x-16 gap-y-10 px-6 pt-10 md:grid-cols-[17rem_1fr] md:px-10 lg:grid-cols-[20rem_1fr]">
          <div className="volume order-last mx-auto w-52 md:order-none md:w-full">
            <ProjectBook title={title} cover={project.cover} />
          </div>
          <div className="min-w-0 md:self-center md:py-16">
            <Link to="/projects" className="gilt-link inline-flex min-h-11 items-center gap-2 font-label text-gilt">
              <ArrowLeft aria-hidden="true" className="size-4" />
              Royal Library
            </Link>
            <h1 className="mt-4 text-[clamp(2.9rem,2rem+3.4vw,5.25rem)] leading-[0.95] font-medium tracking-[-0.015em]">
              <Name project={project} />
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-relaxed">{summary}</p>
            {(live || repo) && (
              <div className="mt-8 flex flex-wrap gap-4">
                {live && <OutwardLink href={live}>Visit the live site</OutwardLink>}
                {repo && <OutwardLink href={repo}>View the code</OutwardLink>}
              </div>
            )}
          </div>
        </div>
        <div className="h-3 bg-[linear-gradient(#e3cd9a,#a38853)]" />
      </header>

      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[20rem_1fr]">
        <aside aria-label="Catalogue record">
          <Record project={project} />
        </aside>
        <div className="min-w-0">
          <Passage title="Overview">
            <p>{overview}</p>
          </Passage>
          {motivation && (
            <Passage title="Why it was made">
              <p>{motivation}</p>
            </Passage>
          )}
          {plates[0] && (
            <Reveal className="mt-12">
              <Plate plate={plates[0]} title={title} eager />
            </Reveal>
          )}
          <Passage title="What it does">
            <ul className="space-y-2.5">
              {features.map((feature) => (
                <li key={feature} className="relative pl-7">
                  <span aria-hidden="true" className="absolute top-[0.7em] left-0 size-2 rotate-45 bg-gold" />
                  {feature}
                </li>
              ))}
            </ul>
          </Passage>
          {contribution && (
            <Passage title="My part in it">
              <p>{contribution}</p>
            </Passage>
          )}
          {plates.length > 1 && (
            <div className="mt-14 space-y-12">
              {plates.slice(1).map((plate) => (
                <Reveal key={plate.id}>
                  <Plate plate={plate} title={title} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>

      <FloralDivider className="mx-auto" />
      <nav aria-label="More projects" className="mx-auto flex max-w-6xl justify-between gap-6 px-6 pt-8 pb-20 md:px-10">
        <Link to={`/projects/${previous.slug}`} className="group flex items-center gap-3 font-display text-xl font-semibold sm:text-2xl">
          <ArrowLeft aria-hidden="true" className="size-5 shrink-0 transition-transform group-hover:-translate-x-1" />
          <span>
            <span className="block font-label text-base font-normal text-mocha">Previous volume</span>
            <Name project={previous} />
          </span>
        </Link>
        <Link to={`/projects/${next.slug}`} className="group flex items-center gap-3 text-right font-display text-xl font-semibold sm:text-2xl">
          <span>
            <span className="block font-label text-base font-normal text-mocha">Next volume</span>
            <Name project={next} />
          </span>
          <ArrowRight aria-hidden="true" className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </nav>
    </article>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((candidate) => candidate.slug === slug)
  return project ? <Volume project={project} /> : <NotFound />
}
