import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { getProfile, getSocials } from '../data/portfolioData.js'
import BrandIcon from './BrandIcon.jsx'
import RichText from './RichText.jsx'

/**
 * Contact page: social platforms (narrow column) beside direct messaging channels and
 * in-person meetings (wide column). Copy comes from `pages.contact.connect` in portfolio.json.
 */
export default function ConnectSection({ social, direct }) {
  const profile = getProfile()
  const socials = getSocials()
  const { inPerson } = direct

  return (
    <section className="connect-section section-pad">
      {/* Left column: social platforms. */}
      <div className="connect-social">
        <p className="eyebrow">{social.eyebrow}</p>
        <h2><RichText lines={social.heading} /></h2>
        <div className="history-label"><span>{social.listLabel}</span><span>{socials.length} {social.countLabel}</span></div>
        <ul className="platform-list">
          {/* One row per platform, opening the profile in a new tab. */}
          {socials.map((item) => (
            <li key={item.url}>
              <a className="platform-row" href={item.url} target="_blank" rel="noreferrer">
                <span className="platform-icon" aria-hidden="true"><BrandIcon platform={item.platform} fallback={item.label.charAt(0)} /></span>
                <span className="platform-copy">
                  <strong>{item.label}</strong>
                  <span className="platform-handle">{item.handle}</span>
                  <span className="platform-description">{item.description}</span>
                </span>
                <ArrowUpRight className="platform-arrow" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Right column: messaging apps and meeting in person. */}
      <div className="connect-direct">
        <p className="eyebrow">{direct.eyebrow}</p>
        <h2><RichText lines={direct.heading} /></h2>
        <p className="connect-intro">{direct.intro}</p>
        <div className="channel-grid">
          {/* One card per channel; the action link stretches over the whole card. */}
          {direct.channels.map((channel) => (
            <article className={`channel-card ${channel.accent}`} key={channel.platform}>
              <span className="platform-icon" aria-hidden="true"><BrandIcon platform={channel.platform} fallback={channel.label.charAt(0)} /></span>
              <h3>{channel.label}</h3>
              <p className="platform-handle">{channel.handle}</p>
              <p className="channel-description">{channel.description}</p>
              <a className="channel-action" href={channel.url} target="_blank" rel="noreferrer" aria-label={`${channel.actionLabel} on ${channel.label}`}>{channel.actionLabel} <ArrowUpRight size={18} /></a>
            </article>
          ))}
        </div>
        {/* Melbourne-based: invite to meet in person. */}
        <div className="in-person">
          <span className="in-person-icon"><MapPin /></span>
          <div>
            <h3>{inPerson.title}</h3>
            <p>{inPerson.text}</p>
            <p className="in-person-location">{inPerson.location}</p>
            <a className="text-link" href={`mailto:${profile.email}?subject=${encodeURIComponent(inPerson.emailSubject)}`}>{inPerson.actionLabel} <Mail size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
