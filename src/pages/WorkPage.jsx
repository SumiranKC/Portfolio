import { getPage, getProfile } from '../data/portfolioData.js'
import ExploreSection from '../components/ExploreSection.jsx'
import PageHero from '../components/PageHero.jsx'
import WorkSection from '../components/WorkSection.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

/** Work page: hero, every project with filters, then links to Education and Experience. */
export default function WorkPage() {
  const page = getPage('work')
  // Browser tab title, e.g. "About — Sumiran".
  useDocumentTitle(`${page.title} — ${getProfile().name}`)

  return (
    <>
      <PageHero kicker={page.hero.kicker} heading={page.hero.heading} />
      <WorkSection contactTo="/contact" />
      <ExploreSection content={page.explore} />
    </>
  )
}
