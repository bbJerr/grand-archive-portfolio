import { Mail } from 'lucide-react'
import { useSearchParams } from 'react-router'
import letters from '../assets/images/letters.svg'
import quill from '../assets/images/quill.svg'
import SocialIcon from '../components/common/SocialIcon'
import ContactForm from '../components/forms/ContactForm'
import GoldenRose from '../components/secrets/GoldenRose'
import { site, socials } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

const outward =
  'flex min-h-11 items-center gap-2.5 underline decoration-gold underline-offset-4 hover:decoration-gilt'

export default function Contact() {
  usePageMeta('Correspondence / Contact', 'Write to Jerra Kirsten Javier about work, projects, or ideas.')
  const [params] = useSearchParams()

  return (
    // The writing desk: a mocha wood top with a tooled navy leather inlay
    <div className="on-navy desk mt-20 p-2.5 text-ivory sm:p-5">
      <div className="relative overflow-hidden bg-[radial-gradient(ellipse_70%_60%_at_50%_30%,#3d5974,#263b52_80%)] px-6 pt-12 pb-16 shadow-[inset_0_0_0_1px_#1b2b3d,inset_0_0_0_8px_#263b52,inset_0_0_0_10px_#b49a68,inset_0_0_0_13px_#263b52,inset_0_0_0_14px_#8a7d5e,inset_0_0_50px_rgb(12_22_34/0.7)] sm:px-10 md:pt-16 md:pb-24">
        <img src={quill} alt="" className="absolute top-56 left-[max(1.5rem,calc(50%-41rem))] hidden w-72 xl:block" />
        <img src={letters} alt="" className="absolute top-40 right-[max(1.5rem,calc(50%-41rem))] hidden w-72 xl:block" />

        <header className="relative text-center">
          <h1 className="text-[clamp(2.7rem,1.9rem+3.6vw,5.25rem)] leading-[0.95] font-medium tracking-[-0.015em]">
            Correspondence
            <span className="mt-3 block font-label text-lg font-normal tracking-normal text-gilt">Contact</span>
          </h1>
          <p className="mx-auto mt-5 max-w-md px-3 text-lg">
            For work, a project, or a question about anything in these archives.
          </p>
        </header>

        <div className="letter relative mx-auto mt-10 max-w-[41rem] bg-vellum px-5 py-9 text-navy shadow-[0_30px_50px_-18px_rgb(8_14_22/0.8)] sm:px-14 sm:py-14">
          <ContactForm subject={params.get('subject') ?? ''} />
        </div>

        <ul className="relative mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-x-8 gap-y-1 px-3 font-label">
          <li>
            <a href={`mailto:${site.email}`} className={outward}>
              <Mail aria-hidden="true" className="size-5" />
              {site.email}
            </a>
          </li>
          {socials.map(({ id, label, url }) => (
            <li key={id}>
              <a href={url} target="_blank" rel="noreferrer" className={outward}>
                <SocialIcon id={id} />
                {label}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <GoldenRose id="contact" className="bottom-5 left-5" />
      </div>
    </div>
  )
}
