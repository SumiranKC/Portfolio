import { Fragment } from 'react'
import { Link } from 'react-router'
import { ArrowDown, Asterisk } from 'lucide-react'
import { getHero, getSiteMeta, getTicker } from '../data/portfolioData.js'
import AboutSection from '../components/AboutSection.jsx'
import ContactSection from '../components/ContactSection.jsx'
import EducationSection from '../components/EducationSection.jsx'
import ExperienceSection from '../components/ExperienceSection.jsx'
import RichText from '../components/RichText.jsx'
import SkillsSection from '../components/SkillsSection.jsx'
import WorkSection from '../components/WorkSection.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

/** Home page: hero, ticker and a preview of every section, each linking to its own page. */
export default function HomePage() {
  const hero = getHero()
  const ticker = getTicker()

  // The ticker repeats its leading phrases so the strip stays filled while it scrolls.
  const tickerPhrases = [...ticker, ...ticker.slice(0, 2)]

  useDocumentTitle(getSiteMeta().title)

  return (
    <>
      {/* Hero: headline, intro, arrow down to the projects and the spinning orbit. */}
      <section className="hero" id="top">
        <div className="hero-kicker"><Asterisk size={18} /> {hero.kicker}</div>
        <h1><RichText lines={hero.heading} /></h1>
        <div className="hero-bottom">
          <p>{hero.intro}</p>
          <Link className="circle-link" to="#work" aria-label="View selected work"><ArrowDown /></Link>
        </div>
        <div className="hero-orbit" aria-hidden="true">{hero.orbitWords.map((word) => <span key={word}>{word}</span>)}</div>
      </section>

      {/* Scrolling strip of phrases (decorative). */}
      <div className="ticker" aria-hidden="true"><div>{tickerPhrases.map((phrase, index) => <Fragment key={index}>{index > 0 && ' '}{phrase} <Asterisk /></Fragment>)}</div></div>

      <WorkSection numbered preview linkToPage />

      <AboutSection numbered linkToPage />

      <SkillsSection linkToPage />

      {/* Experience and Education share one row: two columns side by side. */}
      <div className="journey-split">
        <ExperienceSection numbered linkToPage />
        <EducationSection numbered linkToPage />
      </div>

      <ContactSection numbered linkToPage />
    </>
  )
}
