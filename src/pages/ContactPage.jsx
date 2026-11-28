import { getPage, getProfile } from '../data/portfolioData.js'
import ConnectSection from '../components/ConnectSection.jsx'
import ContactSection from '../components/ContactSection.jsx'
import PageHero from '../components/PageHero.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

/** Contact page: hero, social + direct channels, then the contact form. */
export default function ContactPage() {
  const page = getPage('contact')
  // Browser tab title, e.g. "About — Sumiran".
  useDocumentTitle(`${page.title} — ${getProfile().name}`)

  return (
    <>
      <PageHero kicker={page.hero.kicker} heading={page.hero.heading} />
      <ConnectSection social={page.connect.social} direct={page.connect.direct} />
      <ContactSection />
    </>
  )
}
