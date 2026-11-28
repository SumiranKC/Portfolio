import { Mail, Sparkles } from 'lucide-react'
import { getAbout, getProfile } from '../data/portfolioData.js'
import SectionEyebrow from './SectionEyebrow.jsx'
import SectionTitle from './SectionTitle.jsx'

/** About copy + résumé link. Used on the home page (`numbered`) and as the body of the About page. `linkToPage` (home page) links the heading to the section's own page. */
export default function AboutSection({ numbered = false, linkToPage = false }) {
  const profile = getProfile()
  const about = getAbout()

  return (
    <section className="about-section section-pad" id="about">
      <div className="about-stamp" aria-hidden="true"><Sparkles /><span>{about.stamp}</span></div>
      <div className="about-copy">
        <SectionEyebrow section={about} numbered={numbered} />
        <SectionTitle lines={about.heading} to={linkToPage ? about.pageHref : undefined} />
        <div className="about-body">
          {/* One paragraph per entry in portfolio.json. */}
          {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <a className="text-link" href={`mailto:${profile.email}?subject=${encodeURIComponent(about.resume.emailSubject)}`}>{about.resume.label} <Mail size={18} /></a>
      </div>
    </section>
  )
}
