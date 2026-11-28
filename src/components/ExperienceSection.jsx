import { getExperience } from '../data/portfolioData.js'
import JumpLink from './JumpLink.jsx'
import SectionEyebrow from './SectionEyebrow.jsx'
import SectionTitle from './SectionTitle.jsx'

/**
 * Experience heading + list of roles.
 * Home page: `numbered`, each row shows period, job title and company.
 * Experience page: `detailed={false}`, job title and workplace only (details get their own sections).
 * `linkToPage` (home page) links the heading to the section's own page.
 */
export default function ExperienceSection({ numbered = false, detailed = true, linkToPage = false }) {
  const experience = getExperience()

  return (
    <section className="journey-section experience-section section-pad" id="experience">
      <div className="section-heading journey-heading">
        <div><SectionEyebrow section={experience} numbered={numbered} /><SectionTitle lines={experience.heading} to={linkToPage ? experience.pageHref : undefined} /></div>
        <p className="section-intro">{experience.intro}</p>
      </div>
      <div className="history-column history-wide">
        <div className="history-label"><span>{experience.listLabel}</span><span>{experience.items.length} {experience.countLabel}</span></div>
        {/* Home: a full row per role. Page: a compact row that jumps to its details. */}
        {experience.items.map((item) => (detailed
          ? <article className="history-item" key={`${item.period}-${item.role}`}><span className="history-period">{item.period}</span><div><h3>{item.role}</h3><h4>{item.company}</h4></div></article>
          : <JumpLink to={`#${item.id}`} icon={item.icon} title={item.role} subtitle={item.company} key={item.id} />
        ))}
      </div>
    </section>
  )
}
