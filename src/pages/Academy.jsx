import { Fragment } from 'react'
import { Link } from 'react-router'
import observatory from '../assets/images/observatory.svg'
import HouseCrest from '../components/common/HouseCrest'
import Reveal from '../components/common/Reveal'
import SectionHeading from '../components/common/SectionHeading'
import GoldenRose from '../components/secrets/GoldenRose'
import Perch from '../components/secrets/Perch'
import { education } from '../data/education'
import { disciplines, practisedIn } from '../data/skills'
import { usePageMeta } from '../hooks/usePageMeta'

const inline = 'underline decoration-gold underline-offset-4 hover:decoration-navy'

function Practice({ technology }) {
  const works = practisedIn(technology)
  if (works === 'everywhere') {
    return (
      <Link to="/projects" className={inline}>
        Throughout the Royal Library
      </Link>
    )
  }
  return works.map(({ title, slug }, i) => (
    <Fragment key={title}>
      {i > 0 && ', '}
      <Link to={slug ? `/projects/${slug}` : `/projects?q=${encodeURIComponent(title)}`} className={inline}>
        {title}
      </Link>
    </Fragment>
  ))
}

function Discipline({ discipline }) {
  const { name, plain, technologies } = discipline
  const inUse = technologies.filter((technology) => practisedIn(technology).length > 0)
  const others = technologies.filter((technology) => !inUse.includes(technology))
  return (
    <section className="grid gap-x-14 gap-y-5 border-t border-gold py-10 lg:grid-cols-[19rem_1fr]">
      <div>
        <h3 className="text-[2rem] leading-tight font-semibold">{name}</h3>
        <p className="font-label text-mocha">{plain}</p>
      </div>
      <div>
        {inUse.length > 0 && (
          <dl>
            {inUse.map((technology) => (
              <div
                key={technology}
                className="grid gap-x-8 border-b border-gold/40 py-3 first:pt-0 last:border-0 sm:grid-cols-[11rem_1fr]"
              >
                <dt className="font-label text-lg font-medium">{technology}</dt>
                <dd>
                  <Practice technology={technology} />
                </dd>
              </div>
            ))}
          </dl>
        )}
        {others.length > 0 && (
          <ul className={`flex flex-wrap gap-x-10 font-label text-lg font-medium ${inUse.length ? 'border-t border-gold/40 pt-3' : ''}`}>
            {others.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default function Academy() {
  usePageMeta(
    'The Academy / Skills & Education',
    'Skills and education of Jerra Kirsten Javier, BS in Information Technology student at the University of Cebu – Banilad.',
  )

  return (
    <>
      <header className="relative mt-20 grid h-[25rem] place-items-center overflow-hidden bg-ink text-ivory sm:h-[30rem] 2xl:h-[36rem]">
        <img src={observatory} alt="" className="absolute inset-0 size-full object-cover object-bottom" />
        <h1 className="relative -mt-14 text-center text-[clamp(3rem,2.3rem+2.4vw,4.75rem)] leading-[0.88] font-semibold">
          The
          <br />
          Academy
          <span className="mt-4 block font-label text-lg font-normal">Skills &amp; Education</span>
        </h1>
        <Perch name="balcony" className="balcony-rail right-[12%] md:right-[4%]" />
      </header>

      <section className="px-4 py-16 md:px-10 md:py-24" aria-labelledby="education">
        <Reveal className="relative mx-auto max-w-5xl border border-gold bg-vellum px-6 py-12 shadow-[inset_0_0_0_7px_#fbf8f1,inset_0_0_0_8px_rgb(180_154_104/0.55),0_26px_44px_-30px_rgb(38_59_82/0.7)] sm:px-14 md:grid md:grid-cols-[auto_1fr] md:items-center md:gap-14">
          <HouseCrest className="mx-auto h-44 w-auto md:h-56" />
          <div className="mt-8 text-center md:mt-0 md:text-left">
            <h2 id="education" className="text-[clamp(2.2rem,1.6rem+2vw,3.25rem)] leading-[1.02] font-medium">
              {education.school}
            </h2>
            <p className="mt-4 text-xl">{education.program}</p>
            <p className="mt-4 font-label text-mocha">
              {education.status}, since {education.since}
            </p>
          </div>
          <GoldenRose id="academy" className="top-4 right-4" />
        </Reveal>
      </section>

      <section className="px-6 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading lead="The tools I work with, and projects where you can see them in use.">
            Course of Study
          </SectionHeading>
          <div className="mt-12 border-b border-gold">
            {disciplines.map((discipline) => (
              <Reveal key={discipline.name}>
                <Discipline discipline={discipline} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
