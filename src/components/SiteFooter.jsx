import { Link } from 'react-router'
import { Mail } from 'lucide-react'
import { getFooter, getProfile, getSocials } from '../data/portfolioData.js'
import BrandIcon from './BrandIcon.jsx'

/** Footer on every page: logo, copyright, social links and email. `ref` lets BackToTop measure it. */
export default function SiteFooter({ ref }) {
  const profile = getProfile()
  const footer = getFooter()
  const socials = getSocials()

  return (
    <footer ref={ref}>
      <Link className="brand footer-brand" to="/"><span>{profile.initial}</span> {profile.brandLabel}</Link>
      <p>© {new Date().getFullYear()} · {footer.tagline}</p>
      <div className="socials">
        {/* One round icon link per social profile. */}
        {socials.map((social) => (
          <a key={social.url} href={social.url} target="_blank" rel="noreferrer" aria-label={social.label}><BrandIcon platform={social.platform} fallback={social.label} /></a>
        ))}
        <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
      </div>
    </footer>
  )
}
