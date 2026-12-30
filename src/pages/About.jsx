import { Link } from 'react-router'
import ButtonLink from '../components/common/ButtonLink'
import FloralDivider from '../components/common/FloralDivider'
import PortraitFrame from '../components/common/PortraitFrame'
import Reveal from '../components/common/Reveal'
import SectionHeading from '../components/common/SectionHeading'
import GoldenRose from '../components/secrets/GoldenRose'
import Perch from '../components/secrets/Perch'
import { education } from '../data/education'
import { chapters } from '../data/journey'
import { usePageMeta } from '../hooks/usePageMeta'

const inline = 'underline decoration-gold underline-offset-4 hover:decoration-navy'

function Work({ slug, children }) {
  return (
    <Link to={`/projects/${slug}`} className={inline}>
      {children}
    </Link>
  )
}

function Chapter({ title, children }) {
  return (
    <section className="grid gap-x-14 gap-y-3 border-t border-gold py-10 md:grid-cols-[15rem_1fr]">
      <h2 className="text-[2rem] leading-[1.08] font-semibold">{title}</h2>
      <div className="max-w-2xl space-y-5 text-lg">{children}</div>
    </section>
  )
}

export default function About() {
  usePageMeta(
    'Family Chronicle / About',
    'Jerra Kirsten Javier is a software developer and IT student from Cebu, Philippines.',
  )

  return (
    <>
      {/* A panelled wall with the portrait hung on it */}
      <header className="on-navy relative mt-20 overflow-hidden bg-[radial-gradient(ellipse_60%_80%_at_26%_45%,#4a6783,#263b52_75%)] text-ivory">
        <div aria-hidden="true" className="absolute inset-5 hidden border border-gold/45 md:inset-8 md:block" />
        <div aria-hidden="true" className="absolute inset-7 hidden border border-gold/25 md:inset-10 md:block" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-x-16 gap-y-10 px-6 pt-10 pb-16 md:grid-cols-[1fr_1.15fr] md:px-20 md:py-20 xl:px-10">
          <div className="mx-auto w-full max-w-[16rem] md:max-w-[23rem]">
            <PortraitFrame />
          </div>
          <div>
            <h1 className="text-[clamp(3rem,2rem+4vw,5.75rem)] leading-[0.92] font-medium tracking-[-0.015em]">
              Family Chronicle
              <span className="mt-4 block font-label text-lg font-normal tracking-normal text-gilt">About</span>
            </h1>
            <p className="mt-7 max-w-lg text-xl leading-relaxed">
              I am Jerra Kirsten Javier, a software developer and IT student from Cebu, Philippines. I
              like building applications that are pleasant to look at and easy to use.
            </p>
          </div>
        </div>
        <div className="relative h-3 bg-[linear-gradient(#e3cd9a,#a38853)]" />
      </header>
      <div className="relative">
        <Perch name="rail" className="right-[6%] -top-2.5" />
      </div>

      <div className="mx-auto max-w-5xl px-6 pt-16 pb-10 md:px-10 md:pt-24">
        <Reveal>
          <Chapter title="Where I study">
            <p>
              Since {education.since}, I have been studying at the {education.school}, where I am
              pursuing a {education.program}.
            </p>
          </Chapter>
        </Reveal>
        <Reveal>
          <Chapter title="How I learned to build">
            <p>
              My earliest published project was a website for a martial arts gym, written in plain
              HTML, CSS, and JavaScript. A few months later I was working in Java and Spring, on a
              finance site and a car sales portal, and learning what happens behind the page.
            </p>
            <p>
              React came next, and it stayed. I first used it for small things, a cat fact generator
              and <Work slug="rae-angelas-delectables">a website for my mother’s catering business</Work>.
              Then I added Firebase, and the projects could hold accounts, conversations, and saved
              work: <Work slug="snapstudy">SnapStudy</Work>, <Work slug="convo">ConVo</Work>, and{' '}
              <Work slug="brain-tease">Brain Tease</Work>.
            </p>
          </Chapter>
        </Reveal>
      </div>

      <figure className="relative bg-[#dfcdca] px-6 py-16 text-center md:py-24">
        <FloralDivider className="mx-auto" />
        <p className="mx-auto mt-8 max-w-4xl font-display text-[clamp(2.1rem,1.5rem+2.6vw,3.75rem)] leading-[1.12] font-medium text-balance italic">
          Turning ideas into thoughtful digital experiences, one creation at a time.
        </p>
        <GoldenRose id="about" className="bottom-4 left-[9%]" />
      </figure>

      <div className="mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-20">
        <Reveal>
          <Chapter title="The part I enjoy">
            <p>
              On a team, I am often the one shaping what people see. I worked mostly on the UI and UX of
              Meals on Wheels, on the interface of SnapStudy, and on the storefront of{' '}
              <Work slug="labulovetreasures">LabuLoveTreasures</Work>, an online shop made for a client.
            </p>
          </Chapter>
        </Reveal>
        <Reveal>
          <Chapter title="Beyond the classroom">
            <p>
              Since November 2024 I have worked remotely for Lithan Singapore, first as a Technology
              Associate and now as a Technology Developer. I have also worked with Microsoft Power
              Apps, Dataverse, and SharePoint.
            </p>
          </Chapter>
        </Reveal>
        <Reveal>
          <Chapter title="What comes next">
            <p>
              I am growing on both sides of the page, front end and back end, through coursework and
              projects of my own. The latest is <Work slug="mohab">MoHab</Work>, a mood and habit
              tracker that began as a much simpler bullet journal.
            </p>
          </Chapter>
        </Reveal>
      </div>

      <section className="bg-pearl px-6 py-20 md:px-10">
        <Reveal className="mx-auto max-w-5xl">
          <SectionHeading>Milestones</SectionHeading>
          <ol className="mt-10 grid gap-x-14 sm:grid-cols-2">
            {chapters.map(({ date, title }) => (
              <li key={title} className="flex items-baseline justify-between gap-6 border-b border-gold py-4">
                <span className="font-display text-[1.45rem] leading-tight font-semibold">{title}</span>
                <span className="shrink-0 font-label text-[#665449]">{date}</span>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-4">
            <ButtonLink to="/records">See the House Records</ButtonLink>
            <ButtonLink to="/contact" variant="paper">
              Send a Letter
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  )
}
