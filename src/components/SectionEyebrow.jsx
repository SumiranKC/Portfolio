import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

/**
 * Small uppercase label above a section heading.
 *
 * Home-page sections carry a running number in portfolio.json ("number": "02"), shown as
 * "02 / About me" only where `numbered` is set, i.e. on the home page, where the numbers follow
 * the order of the sections. Standalone pages show just the label ("About me").
 *
 * `to` turns the label into a link. It's used for sections whose only heading is this label
 * ("What I bring").
 */
export default function SectionEyebrow({ section, numbered = false, to }) {
  const label = numbered && section.number ? `${section.number} / ${section.eyebrow}` : section.eyebrow
  if (!to) return <p className="eyebrow">{label}</p>
  return <p className="eyebrow"><Link className="eyebrow-link" to={to}>{label}<ArrowUpRight aria-hidden="true" /></Link></p>
}
