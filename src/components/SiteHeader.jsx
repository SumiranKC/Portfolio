import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { getNavigation, getProfile } from '../data/portfolioData.js'
import useBodyScrollLock from '../hooks/useBodyScrollLock.js'

/** Top navigation bar: logo, page links, "Let's talk" button and the mobile menu toggle. */
export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const profile = getProfile()
  const navigation = getNavigation()

  // Stop the page scrolling behind the open mobile menu.
  useBodyScrollLock(menuOpen)

  const closeMenu = () => setMenuOpen(false)
  // A link is "current" when it points to the page being viewed (links with a #section never are).
  const isCurrentPage = (href) => !href.includes('#') && href === pathname

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Home" onClick={closeMenu}><span>{profile.initial}</span> {profile.brandLabel}</Link>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {/* Page links from portfolio.json, then the call-to-action button. */}
        {navigation.links.map((link) => (
          <Link key={link.href} to={link.href} onClick={closeMenu} aria-current={isCurrentPage(link.href) ? 'page' : undefined}>{link.label}</Link>
        ))}
        <Link className="nav-cta" to={navigation.cta.href} onClick={closeMenu} aria-current={isCurrentPage(navigation.cta.href) ? 'page' : undefined}>{navigation.cta.label} <ArrowUpRight size={16} /></Link>
      </nav>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
    </header>
  )
}
