import { ArrowUpRight, Download } from 'lucide-react'
import { Link } from 'react-router'
import ButtonLink from '../components/common/ButtonLink'
import FloralDivider from '../components/common/FloralDivider'
import HouseCrest from '../components/common/HouseCrest'
import GoldenRose from '../components/secrets/GoldenRose'
import { education } from '../data/education'
import { experience } from '../data/experience'
import { resume } from '../data/resume'
import { site, socials } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

const inline =
  'inline-flex min-h-11 items-center gap-1.5 font-label underline decoration-gold underline-offset-4 hover:decoration-navy'

function Entry({ entry }) {
  const { role, kind, date, points = [], slug, repo } = entry
  return (
    <li className="grid gap-x-10 gap-y-1 border-t border-gold/50 py-7 first:border-0 md:grid-cols-[1fr_auto]">
      <div>
        <h3 className="text-[1.7rem] leading-tight font-semibold">{role}</h3>
        <p className="font-label text-mocha">{kind}</p>
      </div>
      {date && <p className="font-label text-mocha md:pt-1.5 md:text-right">{date}</p>}
      <div className="md:col-span-2">
        <ul className="mt-2 max-w-2xl space-y-1.5 empty:hidden">
          {points.map((point) => (
            <li key={point} className="relative pl-6">
              <span aria-hidden="true" className="absolute top-[0.65em] left-0 size-[7px] rotate-45 bg-gold" />
              {point}
            </li>
          ))}
        </ul>
        {slug && (
          <Link to={`/projects/${slug}`} className={`${inline} mt-2`}>
            Read about {role}
          </Link>
        )}
        {repo && (
          <a href={repo} target="_blank" rel="noreferrer" className={`${inline} mt-2`}>
            View the code
            <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only">of {role} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </li>
  )
}

function ResumeButton() {
  if (!resume) return <ButtonLink to="/contact?subject=Resume%20request">Request My Resume</ButtonLink>
  return (
    <a
      href={resume}
      download="Jerra-Kirsten-Javier-Resume.pdf"
      className="bound inline-flex min-h-13 items-center justify-center gap-3 bg-navy px-8 py-3 font-label text-[0.95rem] tracking-[0.06em] text-ivory hover:bg-ink"
    >
      <Download aria-hidden="true" className="size-5" />
      Download Resume (PDF)
    </a>
  )
}

export default function Records() {
  usePageMeta(
    'House Records / Experience',
    'Experience of Jerra Kirsten Javier: work, client projects, and academic projects.',
  )

  return (
    <div className="bg-pearl px-3 pt-28 pb-20 sm:px-6 md:pt-36 md:pb-28">
      {/* The register: one long sheet with a tooled border and a ribbon marker */}
      <div className="relative mx-auto max-w-5xl bg-vellum px-6 pt-14 pb-12 shadow-[inset_0_0_0_9px_#fbf8f1,inset_0_0_0_10px_#b49a68,inset_0_0_0_14px_#fbf8f1,inset_0_0_0_15px_rgb(180_154_104/0.5),0_34px_60px_-34px_rgb(38_59_82/0.8)] sm:px-14 md:px-20 md:pt-20">
        <svg viewBox="0 0 40 150" className="absolute -top-3 right-8 h-28 drop-shadow-[0_4px_4px_rgb(38_59_82/0.35)] sm:right-14 sm:h-40" aria-hidden="true">
          <path d="M0 0H40V150L20 130 0 150Z" fill="#8b5a66" />
          <path d="M5 0V136M35 0V136" stroke="#dcc697" strokeWidth="1.200" />
        </svg>

        <header className="text-center">
          <HouseCrest className="mx-auto h-32 w-auto md:h-40" />
          <h1 className="mt-7 text-[clamp(2.9rem,2rem+3.4vw,5rem)] leading-[0.95] font-medium tracking-[-0.015em]">
            House Records
            <span className="mt-3 block font-label text-lg font-normal tracking-normal">Experience</span>
          </h1>
          <FloralDivider className="mx-auto my-8" />
          <p className="font-display text-3xl font-semibold">{site.owner}</p>
          <p className="font-label text-mocha">Software Developer, Cebu, Philippines</p>
          <div className="mt-8">
            <ResumeButton />
          </div>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-7">
            <li>
              <a href={`mailto:${site.email}`} className={inline}>
                {site.email}
              </a>
            </li>
            {socials.map(({ id, label, url }) => (
              <li key={id}>
                <a href={url} target="_blank" rel="noreferrer" className={inline}>
                  {label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </header>

        {experience.map(({ title, entries }) => (
          <section key={title} className="mt-14">
            <h2 className="border-b-3 border-double border-gold pb-3 text-[2.3rem] leading-tight font-medium">{title}</h2>
            <ul>
              {entries.map((entry) => (
                <Entry key={entry.role} entry={entry} />
              ))}
            </ul>
          </section>
        ))}

        <section className="mt-14">
          <h2 className="border-b-3 border-double border-gold pb-3 text-[2.3rem] leading-tight font-medium">Education</h2>
          <ul>
            <Entry
              entry={{
                role: education.school,
                kind: education.shortProgram,
                date: `Since ${education.since}`,
                points: [`${education.status} the degree`],
              }}
            />
          </ul>
          <Link to="/academy" className={inline}>
            See skills and education in the Academy
          </Link>
        </section>
        <GoldenRose id="records" className="right-5 bottom-5" />
      </div>
    </div>
  )
}
