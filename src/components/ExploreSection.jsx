import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { getEducation, getExperience, getProjects, getProjectsSection } from '../data/portfolioData.js'
import RichText from './RichText.jsx'
import SectionEyebrow from './SectionEyebrow.jsx'

/** "2 qualifications", "3 roles", "8 projects": counted from the data so it never goes stale. */
const countFor = {
  education: () => `${getEducation().items.length} ${getEducation().countLabel}`,
  experience: () => `${getExperience().items.length} ${getExperience().countLabel}`,
  projects: () => `${getProjects().length} ${getProjectsSection().countLabel}`,
}

/** Small closing section pointing visitors on to other parts of the portfolio. */
export default function ExploreSection({ content }) {
  return (
    <section className="explore-section">
      <SectionEyebrow section={content} />
      <h2><RichText lines={content.heading} /></h2>
      <ul className="explore-grid">
        {/* One card per destination page. */}
        {content.items.map((item) => (
          <li key={item.href}>
            <Link className="explore-card" to={item.href}>
              <span className="explore-meta"><span>{countFor[item.source]?.()}</span><ArrowUpRight aria-hidden="true" /></span>
              <h3>{item.label}</h3>
              <p>{item.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
