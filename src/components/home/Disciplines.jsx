import { ChevronDown } from 'lucide-react'
import { disciplines } from '../../data/skills'
import ButtonLink from '../common/ButtonLink'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

export default function Disciplines() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <SectionHeading lead="Open a discipline to see the tools I work with and where I have used them.">
              Knowledge and Disciplines
            </SectionHeading>
            <ButtonLink to="/academy" className="mt-8">
              Visit the Academy
            </ButtonLink>
          </div>
        </Reveal>

        <div className="border-t border-gold">
          {disciplines.map(({ name, plain, note, technologies }, i) => (
            <details key={name} name="disciplines" open={i === 0} className="drawer group border-b border-gold">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6">
                <span>
                  <span className="block font-display text-[1.75rem] leading-tight font-semibold sm:text-[2rem]">
                    {name}
                  </span>
                  <span className="block font-label text-mocha">{plain}</span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-6 shrink-0 transition-transform duration-500 group-open:rotate-180"
                />
              </summary>
              <div className="pb-8">
                <ul className="flex flex-wrap gap-2.5">
                  {technologies.map((technology) => (
                    <li key={technology} className="border border-gold bg-vellum px-4 py-1.5 font-label">
                      {technology}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 max-w-xl">{note}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
