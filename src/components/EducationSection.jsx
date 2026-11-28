import { getEducation } from '../data/portfolioData.js'
import JumpLink from './JumpLink.jsx'
import SectionEyebrow from './SectionEyebrow.jsx'
import SectionTitle from './SectionTitle.jsx'

/**
 * Education heading + list of qualifications.
 * Home page: `numbered`, each row shows period, qualification and college.
 * Education page: `detailed={false}`, names only (details get their own sections below).
 * `linkToPage` (home page) links the heading to the section's own page.
 */
export default function EducationSection({ numbered = false, detailed = true, linkToPage = false }) {
  const education = getEducation()

  return (
    <section className="education-section section-pad" id="education">
      <div className="section-heading journey-heading">
        <div><SectionEyebrow section={education} numbered={numbered} /><SectionTitle lines={education.heading} to={linkToPage ? education.pageHref : undefined} /></div>
        <p className="section-intro">{education.intro}</p>
      </div>
      <div className="history-column history-wide">
        <div className="history-label"><span>{education.listLabel}</span><span>{education.items.length} {education.countLabel}</span></div>
        {/* Home: a full row per qualification. Page: a compact row that jumps to its details. */}
        {education.items.map((item) => (detailed
          ? <article className="history-item" key={`${item.period}-${item.degree}`}><span className="history-period">{item.period}</span><div><h3>{item.degree}</h3><h4>{item.college}</h4></div></article>
          : <JumpLink to={`#${item.id}`} icon={item.icon} title={item.degree} key={item.id} />
        ))}
      </div>
    </section>
  )
}
