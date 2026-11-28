import { getEducation, getPage, getProfile } from '../data/portfolioData.js'
import CertificationsSection from '../components/CertificationsSection.jsx'
import DetailSection from '../components/DetailSection.jsx'
import EducationSection from '../components/EducationSection.jsx'
import PageHero from '../components/PageHero.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

/** Education page: hero, qualification names, one detail section per qualification, certifications. */
export default function EducationPage() {
  const page = getPage('education')
  // Browser tab title, e.g. "About — Sumiran".
  useDocumentTitle(`${page.title} — ${getProfile().name}`)

  return (
    <>
      <PageHero kicker={page.hero.kicker} heading={page.hero.heading} />
      <EducationSection detailed={false} />
      {/* One detail section per qualification; every second one is mirrored. */}
      {getEducation().items.map((item, index) => (
        <DetailSection
          key={item.id}
          id={item.id}
          eyebrow={item.level}
          title={item.degree}
          meta={`${item.college} · ${item.period}`}
          description={item.description}
          tagsLabel={page.subjectsLabel}
          tags={item.subjects}
          icon={item.icon}
          accent={item.accent}
          badge={item.period}
          reverse={index % 2 === 1}
        />
      ))}
      <CertificationsSection />
    </>
  )
}
