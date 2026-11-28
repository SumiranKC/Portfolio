import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

/** Last known scroll position of each history entry, keyed by location.key. */
const savedPositions = new Map()

/** sessionStorage slot holding the position at the moment the page was unloaded (for reloads). */
const RELOAD_STORAGE_KEY = 'portfolio-scroll-on-unload'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const isReload = () => ['reload', 'back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type)

/** Scroll position saved when this same URL was last unloaded, or null. */
function readPositionBeforeReload() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(RELOAD_STORAGE_KEY))
    return saved?.url === window.location.href ? saved.y : null
  } catch {
    return null
  }
}

/**
 * Client-side navigation doesn't move the scroll position by itself, so:
 * - a link to a URL with a hash ("/#work") scrolls to that section;
 * - a link to any other URL starts at the top of the page;
 * - back/forward returns to where the visitor was on that entry.
 * Moving within the same page scrolls smoothly; arriving on a different page jumps instantly.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const previousPathname = useRef(null)

  // Keep track of where the visitor is on the current history entry.
  useLayoutEffect(() => {
    const save = () => savedPositions.set(key, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [key])

  // On reload/leave, remember the position so the next load can restore it once the page has
  // rendered (the browser's own attempt can run while the page is still empty and land at the top).
  useEffect(() => {
    const onPageHide = () => {
      window.history.scrollRestoration = 'auto'
      try {
        sessionStorage.setItem(RELOAD_STORAGE_KEY, JSON.stringify({ url: window.location.href, y: window.scrollY }))
      } catch { /* storage unavailable (e.g. private mode): fall back to the browser's restoration */ }
    }
    window.addEventListener('pagehide', onPageHide)
    return () => window.removeEventListener('pagehide', onPageHide)
  }, [])

  useLayoutEffect(() => {
    const isFirstRender = previousPathname.current === null
    const samePage = previousPathname.current === pathname
    previousPathname.current = pathname

    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null

    // First load: a reload returns to where the visitor was; otherwise jump to the hash, which
    // the browser tried to do before React had rendered the section.
    if (isFirstRender) {
      const beforeReload = isReload() ? readPositionBeforeReload() : null
      if (beforeReload !== null) window.scrollTo({ top: beforeReload, behavior: 'instant' })
      else if (!isReload()) target?.scrollIntoView({ behavior: 'instant' })
      return
    }

    // The browser would restore back/forward positions before the new page has rendered
    // (e.g. a long home page restored while the short contact page is still showing), so we do it.
    window.history.scrollRestoration = 'manual'

    if (navigationType === 'POP') {
      const saved = savedPositions.get(key)
      // A hash typed into the address bar has no router state ("default" key): treat it as an anchor jump.
      if (saved !== undefined && !(key === 'default' && target)) window.scrollTo({ top: saved, behavior: 'instant' })
      else target?.scrollIntoView({ behavior: 'instant' })
      return
    }

    const behavior = samePage && !prefersReducedMotion() ? 'smooth' : 'instant'
    if (target) target.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, left: 0, behavior })
  }, [pathname, hash, key, navigationType])

  return null
}
