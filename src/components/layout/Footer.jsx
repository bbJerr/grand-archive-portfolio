import { Mail } from 'lucide-react'
import { Link } from 'react-router'
import { rooms, site, socials } from '../../data/site'
import HouseCrest from '../common/HouseCrest'
import SocialIcon from '../common/SocialIcon'
import Perch from '../secrets/Perch'

export default function Footer({ onCrestPress }) {
  return (
    <footer className="on-navy relative bg-navy text-ivory">
      <Perch name="footer" className="top-0 left-[30%] md:left-[14%]" />
      <div className="h-1.5 border-y border-gold/70" />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1fr_1.4fr] lg:items-center md:px-10">
        <div className="flex items-center gap-7">
          <button type="button" onClick={onCrestPress} className="shrink-0 cursor-pointer touch-manipulation">
            <HouseCrest title="Crest of House Javier" className="h-40 w-auto" />
          </button>
          <p className="max-w-64 sm:max-w-sm lg:max-w-64 font-display text-[1.7rem] leading-snug text-gilt italic">
            May your visit to the archives be a pleasant one.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {rooms.map((room) => (
              <li key={room.path} className="border-b border-gold/30">
                <Link
                  to={room.path}
                  className="flex items-baseline justify-between gap-4 py-3 transition-colors hover:text-gilt"
                >
                  <span className="font-display text-xl">{room.name}</span>
                  <span className="font-label text-sm">{room.plain}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 pb-8 font-label text-sm sm:flex-row md:px-10">
        <p>
          © {new Date().getFullYear()} {site.owner}
        </p>
        <ul className="flex flex-wrap justify-center gap-2">
          <li>
            <a
              href={`mailto:${site.email}`}
              className="flex min-h-11 items-center gap-2 px-3 transition-colors hover:text-gilt"
            >
              <Mail aria-hidden="true" className="size-5" />
              Email
            </a>
          </li>
          {socials.map(({ id, label, url }) => (
            <li key={id}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center gap-2 px-3 transition-colors hover:text-gilt"
              >
                <SocialIcon id={id} />
                {label}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
