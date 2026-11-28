import { getPage, getProfile } from '../data/portfolioData.js'
import AboutSection from '../components/AboutSection.jsx'
import ExploreSection from '../components/ExploreSection.jsx'
import PageHero from '../components/PageHero.jsx'
import SkillsSection from '../components/SkillsSection.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

/** About page: hero, about copy, skills, then links on to other pages. */
export default function AboutPage() {
  const page = getPage('about')
  // Browser tab title, e.g. "About — Sumiran".
  useDocumentTitle(`${page.title} — ${getProfile().name}`)

  return (
    <>
      <PageHero kicker={page.hero.kicker} heading={page.hero.heading} />
      <AboutSection />
      <SkillsSection />
      <ExploreSection content={page.explore} />
    </>
  )
}
