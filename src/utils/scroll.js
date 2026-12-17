export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function scrollToTop(smooth = true) {
  if (typeof window === 'undefined') return
  const behavior = smooth && !prefersReducedMotion() ? 'smooth' : 'instant'
  window.scrollTo({ top: 0, left: 0, behavior })
}

export function scrollToElement(id) {
  if (typeof document === 'undefined' || !id) return
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
}
