import { Link } from 'react-router'
import { ArrowDown } from 'lucide-react'
import DataIcon from './DataIcon.jsx'

/**
 * Compact list row (icon, title, optional subtitle, down arrow) that jumps to the entry's
 * detail section further down the page, e.g. "#master-of-ai".
 */
export default function JumpLink({ to, icon, title, subtitle }) {
  return (
    <Link className="history-item detail-link" to={to}>
      <span className="platform-icon" aria-hidden="true"><DataIcon name={icon} /></span>
      <div>
        <h3>{title}</h3>
        {subtitle && <h4>{subtitle}</h4>}
      </div>
      <ArrowDown className="detail-link-arrow" aria-hidden="true" />
    </Link>
  )
}
