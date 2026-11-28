import { useEffect } from 'react'

/** Stops the page behind an overlay (mobile menu, project modal) from scrolling while `locked` is true. */
export default function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Put back whatever was there before when unlocking.
    return () => { document.body.style.overflow = previous }
  }, [locked])
}
