import { Asterisk } from 'lucide-react'
import RichText from './RichText.jsx'

/**
 * Title block at the top of every inner page. It sits on the paper background so the
 * navigation bar above it stays readable, and separates the nav from the page content.
 */
export default function PageHero({ kicker, heading }) {
  return (
    <section className="page-hero">
      <div className="hero-kicker"><Asterisk size={18} /> {kicker}</div>
      <h1><RichText lines={heading} /></h1>
    </section>
  )
}
