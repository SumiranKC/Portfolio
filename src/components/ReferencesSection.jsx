import { Handshake, Mail } from 'lucide-react'
import { getProfile } from '../data/portfolioData.js'
import RichText from './RichText.jsx'
import SectionEyebrow from './SectionEyebrow.jsx'

/** Experience page: short note that references for past roles are available on request. */
export default function ReferencesSection({ content }) {
  const profile = getProfile()

  return (
    <section className="references-section" id="references">
      <div className="references-heading">
        <span className="references-icon" aria-hidden="true"><Handshake /></span>
        <SectionEyebrow section={content} />
        <h2><RichText lines={content.heading} /></h2>
      </div>
      {/* Note + email link with a pre-filled subject. */}
      <div className="references-body">
        <p>{content.text}</p>
        <a className="text-link" href={`mailto:${profile.email}?subject=${encodeURIComponent(content.emailSubject)}`}>{content.actionLabel} <Mail size={18} /></a>
      </div>
    </section>
  )
}
