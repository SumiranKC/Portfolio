import { useRef } from 'react'
import { Outlet } from 'react-router'
import BackToTop from './BackToTop.jsx'
import ScrollManager from './ScrollManager.jsx'
import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'

/** Shared frame for every page: navigation bar, the page itself, footer, back-to-top button. */
export default function SiteLayout() {
  const footerRef = useRef(null)

  return (
    <div className="site-shell">
      <ScrollManager />
      <SiteHeader />
      <main><Outlet /></main>
      <SiteFooter ref={footerRef} />
      <BackToTop footerRef={footerRef} />
    </div>
  )
}
