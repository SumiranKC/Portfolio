import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { getPageTitle } from '../data/portfolioData.js'
import RichText from './RichText.jsx'

/**
 * A section's main heading. With `to` (used on the home page), the heading links to the
 * section's own page (e.g. "/work"), with an arrow after the text; screen readers also hear
 * which page it leads to.
 */
export default function SectionTitle({ lines, to }) {
  if (!to) return <h2><RichText lines={lines} /></h2>
  const pageName = getPageTitle(to)
  return (
    <h2>
      <Link className="heading-link" to={to}>
        <RichText lines={lines} after={<span className="heading-link-icon" aria-hidden="true"><ArrowUpRight /></span>} />
        {pageName && <span className="visually-hidden"> ({pageName} page)</span>}
      </Link>
    </h2>
  )
}
