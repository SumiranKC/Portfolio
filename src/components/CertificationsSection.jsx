import { BadgeCheck } from 'lucide-react'
import { getCertifications } from '../data/portfolioData.js'
import RichText from './RichText.jsx'
import SectionEyebrow from './SectionEyebrow.jsx'

/** Education page: list of certifications with the year achieved, most recent first. */
export default function CertificationsSection() {
  const certifications = getCertifications()

  return (
    <section className="certifications-section section-pad" id="certifications">
      <div className="section-heading journey-heading">
        <div><SectionEyebrow section={certifications} /><h2><RichText lines={certifications.heading} /></h2></div>
        <p className="section-intro">{certifications.intro}</p>
      </div>
      <div className="history-column history-wide">
        <div className="history-label"><span>{certifications.listLabel}</span><span>{certifications.items.length} {certifications.countLabel}</span></div>
        <ol className="certification-list">
          {/* One row per certification: year, title, one-line description. */}
          {certifications.items.map((item) => (
            <li className="history-item" key={item.title}>
              <span className="history-period">{item.year}</span>
              <div>
                <h3><BadgeCheck aria-hidden="true" />{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
