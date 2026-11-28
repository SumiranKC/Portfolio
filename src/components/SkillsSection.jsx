import { getSkills } from '../data/portfolioData.js'
import { getIcon } from '../data/icons.js'
import SectionEyebrow from './SectionEyebrow.jsx'

/** "What I bring" skills list. Used on the home page and the About page. `linkToPage` (home page) links the heading to the section's own page. */
export default function SkillsSection({ linkToPage = false }) {
  const skills = getSkills()

  return (
    <section className="skills-section section-pad">
      <SectionEyebrow section={skills} to={linkToPage ? skills.pageHref : undefined} />
      <div className="skill-list">
        {/* One row per skill: number, icon, title, description. */}
        {skills.items.map((skill, index) => {
          const Icon = getIcon(skill.icon)
          return <div className="skill-row" key={skill.title}><span className="skill-index">{String(index + 1).padStart(2, '0')}</span><Icon /><h3>{skill.title}</h3><p>{skill.description}</p></div>
        })}
      </div>
    </section>
  )
}
