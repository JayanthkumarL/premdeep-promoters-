import { useCallback, useRef, useState } from 'react'
import { ClosingCtaBand } from './ClosingCtaBand'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileMenu } from './MobileMenu'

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

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-muted-bronze focus:text-on-muted-bronze focus:rounded-sm focus:text-label-lg"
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
