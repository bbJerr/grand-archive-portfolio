import ButtonLink from '../common/ButtonLink'
import PortraitFrame from '../common/PortraitFrame'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'

export default function Introduction() {
  return (
    <section id="introduction" className="scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 lg:gap-24">
        <Reveal>
          <PortraitFrame />
        </Reveal>
        <Reveal delay={0.12}>
          <SectionHeading>Every House Has a Story</SectionHeading>
          <p className="mt-6 max-w-lg text-xl leading-relaxed">
            Behind every creation is a story of curiosity, learning, and persistence. Welcome to my
            collection of work and the journey that continues to shape me as a developer.
          </p>
          <ButtonLink to="/about" className="mt-9">
            Read the Family Chronicle
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
