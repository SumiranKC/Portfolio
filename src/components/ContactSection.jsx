import { useState } from 'react'
import { ArrowUpRight, Check, MoveRight } from 'lucide-react'
import { getContact, getProfile } from '../data/portfolioData.js'
import SectionEyebrow from './SectionEyebrow.jsx'
import SectionTitle from './SectionTitle.jsx'

/** Contact copy + form. Used as the last section of the home page (`numbered`) and on the Contact page. `linkToPage` (home page) links the heading to the section's own page. */
export default function ContactSection({ numbered = false, linkToPage = false }) {
  const [formSent, setFormSent] = useState(false)
  const profile = getProfile()
  const contact = getContact()

  // Demo submit: show the thank-you note for 5s and clear the form (no data is sent anywhere).
  const handleSubmit = (event) => {
    event.preventDefault()
    setFormSent(true)
    event.currentTarget.reset()
    window.setTimeout(() => setFormSent(false), 5000)
  }

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="contact-copy">
        <SectionEyebrow section={contact} numbered={numbered} /><SectionTitle lines={contact.heading} to={linkToPage ? contact.pageHref : undefined} />
        <p>{contact.intro}</p>
        <a href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={18} /></a>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>{contact.form.nameLabel}<input type="text" name="name" placeholder={contact.form.namePlaceholder} required /></label>
        <label>{contact.form.emailLabel}<input type="email" name="email" placeholder={contact.form.emailPlaceholder} required /></label>
        <label>{contact.form.messageLabel}<textarea name="message" placeholder={contact.form.messagePlaceholder} rows="4" required /></label>
        <button type="submit">{contact.form.submitLabel} <MoveRight /></button>
        {formSent && <p className="form-success" role="status"><Check size={18} /> {contact.form.successMessage}</p>}
      </form>
    </section>
  )
}
