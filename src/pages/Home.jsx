import Disciplines from '../components/home/Disciplines'
import FeaturedProjects from '../components/home/FeaturedProjects'
import Hero from '../components/home/Hero'
import Introduction from '../components/home/Introduction'
import Invitation from '../components/home/Invitation'
import Journey from '../components/home/Journey'
import { site } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Home() {
  usePageMeta(null, `The portfolio of ${site.owner}, software developer. ${site.tagline}`)

  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedProjects />
      <Disciplines />
      <Journey />
      <Invitation />
    </>
  )
}
