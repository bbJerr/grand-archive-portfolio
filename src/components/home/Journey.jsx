import { chapters } from '../../data/journey'
import FloralDivider from '../common/FloralDivider'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import GoldenRose from '../secrets/GoldenRose'

const HALF = Math.ceil(chapters.length / 2)
const PAGES = [chapters.slice(0, HALF), chapters.slice(HALF)]

/** The journey, set as two facing pages of an open manuscript. */
export default function Journey() {
  return (
    <section className="bg-pearl px-4 py-20 md:px-10 md:py-28">
      <Reveal className="mx-auto max-w-6xl">
        <SectionHeading className="px-2 text-center">Chapters of My Journey</SectionHeading>
        <FloralDivider className="mx-auto mt-6 mb-12" />

        <div className="relative rounded-md bg-mocha p-2 shadow-[0_34px_60px_-30px_rgb(38_59_82/0.7)] md:p-3">
          <div className="grid rounded-sm bg-vellum lg:grid-cols-2">
            {PAGES.map((page, p) => (
              <ol
                key={page[0].title}
                start={p * HALF + 1}
                className={`px-6 sm:px-12 lg:py-10 ${
                  p
                    ? 'pb-8 lg:bg-[linear-gradient(90deg,rgb(119_100_90/0.32),transparent_14%)]'
                    : 'pt-8 lg:bg-[linear-gradient(270deg,rgb(119_100_90/0.26),transparent_12%)]'
                }`}
              >
                {page.map(({ date, title, text }) => (
                  <li key={title} className="relative border-l border-gold py-5 pl-7">
                    <span
                      aria-hidden="true"
                      className="absolute top-9 -left-[5.5px] size-2.5 rotate-45 border border-gold bg-rose"
                    />
                    <p className="font-label text-mocha">{date}</p>
                    <h3 className="mt-0.5 text-[1.7rem] leading-tight font-semibold">{title}</h3>
                    <p className="mt-2">{text}</p>
                  </li>
                ))}
              </ol>
            ))}
          </div>
          <GoldenRose id="home" className="top-5 right-5 md:top-7 md:right-7" />
        </div>
      </Reveal>
    </section>
  )
}
