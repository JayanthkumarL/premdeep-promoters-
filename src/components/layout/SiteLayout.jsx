import { useCallback, useEffect, useRef, useState } from 'react'
import { ClosingCtaBand } from './ClosingCtaBand'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileMenu } from './MobileMenu'

function getScrollRevealGroups() {
  const groups = []
  const sections = document.querySelectorAll('#main-content section, #contact')

  sections.forEach((section) => {
    if (section.classList.contains('hero-sticky-wrap')) return

    Array.from(section.children)
      .filter((element) => element.tagName === 'DIV' && !element.classList.contains('absolute'))
      .forEach((container) => {
        const children = Array.from(container.children).filter(
          (element) => !element.classList.contains('absolute'),
        )

        children.forEach((child) => {
          groups.push(
            child.classList.contains('grid')
              ? Array.from(child.children)
              : [child],
          )
        })
      })
  })

  const footer = document.querySelector('footer > div')
  if (footer) {
    Array.from(footer.children).forEach((child) => {
      groups.push(child.classList.contains('grid') ? Array.from(child.children) : [child])
    })
  }

  return groups
}

export function SiteLayout({
  children,
  headerMode = 'solid',
  mobileVariant = 'back',
  backLabel = 'HOME',
  backTo = '/',
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuTriggerRef = useRef(null)

  const handleOpenMenu = useCallback(() => setMenuOpen(true), [])
  const handleCloseMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return
    }

    const observedTargets = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          entry.target.classList.remove('scroll-reveal-pending')
          entry.target.classList.add('scroll-reveal-visible')
          entry.target.style.removeProperty('--scroll-reveal-delay')
          observer.unobserve(entry.target)
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -8% 0px',
      },
    )

    const observePageContent = () => {
      getScrollRevealGroups().forEach((group) => {
        group.forEach((target, index) => {
          if (observedTargets.has(target)) return

          observedTargets.add(target)
          target.classList.add('scroll-reveal', 'scroll-reveal-pending')
          target.style.setProperty(
            '--scroll-reveal-delay',
            `${Math.min(index, 4) * 75}ms`,
          )
          observer.observe(target)
        })
      })
    }

    observePageContent()
    const mutations = new MutationObserver(observePageContent)
    const main = document.getElementById('main-content')
    const contact = document.getElementById('contact')
    const footer = document.querySelector('footer')

    ;[main, contact, footer].forEach((element) => {
      if (element) mutations.observe(element, { childList: true, subtree: true })
    })

    return () => {
      mutations.disconnect()
      observer.disconnect()
      observedTargets.forEach((target) => {
        target.classList.remove('scroll-reveal', 'scroll-reveal-pending', 'scroll-reveal-visible')
        target.style.removeProperty('--scroll-reveal-delay')
      })
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-muted-bronze focus:text-on-muted-bronze focus:rounded-md focus:text-label-lg"
      >
        Skip to main content
      </a>

      <Header
        headerMode={headerMode}
        mobileVariant={mobileVariant}
        backLabel={backLabel}
        backTo={backTo}
        onOpenMenu={handleOpenMenu}
        menuTriggerRef={menuTriggerRef}
      />

      <MobileMenu
        isOpen={menuOpen}
        onClose={handleCloseMenu}
        returnFocusRef={menuTriggerRef}
      />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <ClosingCtaBand />
      <Footer />
    </div>
  )
}
