import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { ArrowUp } from 'lucide-react'

/** The button appears once the page has scrolled this many viewport heights (1.5 = 150vh). */
const SHOW_AFTER_VIEWPORTS = 1.5
/** Minimum gap kept between the button and the top of the footer (matches `bottom` in CSS). */
const FOOTER_GAP = 24

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Floating "back to top" button, bottom right, on every page. It stays hidden until the visitor
 * has scrolled 150vh, and it rises as the footer comes into view so it never sits over the
 * footer's links.
 */
export default function BackToTop({ footerRef }) {
  const [visible, setVisible] = useState(false)
  const buttonRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    let frame = 0
    // Show/hide by scroll distance and keep the button above the footer.
    const update = () => {
      frame = 0
      setVisible(window.scrollY >= window.innerHeight * SHOW_AFTER_VIEWPORTS)
      // How far the footer reaches up into the viewport; lift the button by that much.
      const footerTop = footerRef.current?.getBoundingClientRect().top ?? Infinity
      const lift = Math.max(0, window.innerHeight - footerTop)
      buttonRef.current?.style.setProperty('--footer-lift', `${lift}px`)
    }
    // Run `update` at most once per animation frame while scrolling/resizing.
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [footerRef, pathname])

  // Smooth-scroll to the top (instant if the visitor prefers reduced motion).
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
    // Keyboard users continue from the top of the page rather than from a button that just hid.
    document.querySelector('.site-header .brand')?.focus({ preventScroll: true })
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      className={visible ? 'back-to-top visible' : 'back-to-top'}
      style={{ '--footer-gap': `${FOOTER_GAP}px` }}
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <ArrowUp aria-hidden="true" />
    </button>
  )
}
