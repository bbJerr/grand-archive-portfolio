import SectionHeading from '../common/SectionHeading'
import GoldenRose from '../secrets/GoldenRose'
import Perch from '../secrets/Perch'

const linkStyle =
  'inline-flex min-h-11 items-center underline decoration-gold underline-offset-4 hover:decoration-navy'

export default function MinorWorks({ works }) {
  return (
    <section className="relative bg-pearl px-6 py-20 md:px-10">
      <GoldenRose id="projects" className="top-5 right-[7%]" />
      <div className="mx-auto max-w-4xl">
        <SectionHeading lead="Slimmer volumes from earlier in the collection.">Minor Works</SectionHeading>
        <div className="relative mt-10 max-md:hidden">
          <Perch name="shelf" className="top-0 right-24" />
        </div>
        <ul className="border-t border-gold max-md:mt-10">
          {works.map(({ title, summary, technologies, cloth, live, repo }) => (
            <li key={title} className="flex gap-6 border-b border-gold py-6">
              <span
                aria-hidden="true"
                className="relative w-5 shrink-0 rounded-xs shadow-[inset_4px_0_5px_rgb(0_0_0/0.25),inset_-3px_0_4px_rgb(0_0_0/0.2)]"
                style={{ background: cloth }}
              >
                <span className="absolute inset-x-0 top-3 h-2.5 border-y border-gilt" />
                <span className="absolute inset-x-0 bottom-3 h-2.5 border-y border-gilt" />
              </span>
              <div className="grow sm:flex sm:items-center sm:justify-between sm:gap-8">
                <div>
                  <h3 className="text-2xl leading-tight font-semibold">{title}</h3>
                  <p>{summary}</p>
                  <p className="font-label text-[0.95rem] text-[#665449]">{technologies.join(', ')}</p>
                </div>
                <p className="flex shrink-0 gap-6 font-label">
                  {live && (
                    <a href={live} target="_blank" rel="noreferrer" className={linkStyle}>
                      Live site<span className="sr-only"> for {title} (opens in a new tab)</span>
                    </a>
                  )}
                  <a href={repo} target="_blank" rel="noreferrer" className={linkStyle}>
                    Code<span className="sr-only"> for {title} (opens in a new tab)</span>
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
