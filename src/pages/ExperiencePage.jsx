import { getExperience, getPage, getProfile } from '../data/portfolioData.js'
import DetailSection from '../components/DetailSection.jsx'
import ExperienceSection from '../components/ExperienceSection.jsx'
import PageHero from '../components/PageHero.jsx'
import ReferencesSection from '../components/ReferencesSection.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

/** Experience page: hero, role names, one detail section per role, references note. */
export default function ExperiencePage() {
  const page = getPage('experience')
  // Browser tab title, e.g. "About — Sumiran".
  useDocumentTitle(`${page.title} — ${getProfile().name}`)

  return (
    <>
      <PageHero kicker={page.hero.kicker} heading={page.hero.heading} />
      <ExperienceSection detailed={false} />
      {/* One detail section per role; every second one is mirrored. */}
      {getExperience().items.map((item, index) => (
        <DetailSection
          key={item.id}
          id={item.id}
          eyebrow={item.type}
          title={item.role}
          meta={[item.company, item.location, item.period].filter(Boolean).join(' · ')}
          description={item.description}
          tagsLabel={page.focusLabel}
          tags={item.focus}
          icon={item.icon}
          accent={item.accent}
          badge={item.period}
          reverse={index % 2 === 1}
        />
      ))}
      <ReferencesSection content={page.references} />
    </>
  )
}
