import { Mail } from 'lucide-react'
import { site, socials } from '../../data/site'
import ButtonLink from '../common/ButtonLink'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import SocialIcon from '../common/SocialIcon'
import WaxSeal from '../common/WaxSeal'

export default function Invitation() {
  return (
    <section className="bg-[#dfcdca] px-4 py-20 md:px-10 md:py-28">
      <Reveal className="mx-auto max-w-3xl">
        {/* An opened envelope: flap above, letter card below, seal between */}
        <div className="relative shadow-[0_30px_50px_-28px_rgb(94_58_69/0.75)]">
          <svg viewBox="0 0 800 170" preserveAspectRatio="none" className="block h-24 w-full sm:h-40" aria-hidden="true">
            <path d="M0 0H800V170H0Z" fill="#fbf8f1" />
            <path d="M0 0H800L424 160Q400 170 376 160Z" fill="#f1e8d8" stroke="#b49a68" strokeWidth="1.500" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute top-24 left-1/2 -translate-1/2 sm:top-40">
            <WaxSeal />
          </div>
          <div className="bg-vellum px-6 pt-20 pb-14 text-center sm:px-14">
            <SectionHeading>An Invitation to Correspond</SectionHeading>
            <p className="mx-auto mt-5 max-w-lg text-lg">
              If something in these archives caught your eye, or you have an idea worth building, I
              would be glad to hear from you.
            </p>
            <ButtonLink to="/contact" className="mt-8">
              Send a Letter
            </ButtonLink>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-1 font-label">
              <li>
                <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-2 underline decoration-gold underline-offset-4 hover:decoration-navy">
                  <Mail aria-hidden="true" className="size-5" />
                  {site.email}
                </a>
              </li>
              {socials.map(({ id, label, url }) => (
                <li key={id}>
                  <a href={url} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 underline decoration-gold underline-offset-4 hover:decoration-navy">
                    <SocialIcon id={id} />
                    {label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
