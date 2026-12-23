import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { scrollToElement, scrollToTop } from '../../utils/scroll'
import { ArrowBackIcon, MenuIcon } from '../icons/Icons'
import { BrandMark } from '../ui/BrandMark'
import { Button } from '../ui/Button'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Commercial', to: '/commercial' },
  { label: 'Farm Houses', to: '/farm-houses' },
  { label: 'Layouts', to: '/layouts' },
  { label: 'Future Development', to: '/future-development' },
  { label: 'Srinivas Reddy T Complex', to: '/srinivas-reddy-complex' },
]

export function Header({
  headerMode = 'solid',
  mobileVariant = 'back',
  backLabel = 'HOME',
  backTo = '/',
  onOpenMenu,
  menuTriggerRef,
}) {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (headerMode !== 'overlay' && mobileVariant !== 'home') {
      return
    }
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [headerMode, mobileVariant, pathname])

  const handleEnquireClick = () => {
    scrollToElement('contact')
  }

  const handleSameRouteClick = (to) => (e) => {
    if (pathname === to) {
      e.preventDefault()
      scrollToTop(true)
    }
  }

  const isDesktopOverlay = headerMode === 'overlay'
  const isMobileHome = mobileVariant === 'home'

  const desktopBgClass = isDesktopOverlay
    ? scrolled
      ? 'bg-[#0F2A22]/45 backdrop-blur-sm text-on-surface-dark border-b border-outline-dark/50'
      : 'bg-gradient-to-b from-[#0F2A22]/70 to-transparent text-on-surface-dark'
    : scrolled
      ? 'bg-surface/80 backdrop-blur-sm text-on-surface border-b border-outline-variant'
      : 'bg-surface text-on-surface border-b border-outline-variant'

  const mobileBgClass = isMobileHome
    ? scrolled
      ? 'bg-[#0F2A22]/45 backdrop-blur-sm text-on-surface-dark border-b border-outline-dark/50'
      : 'bg-gradient-to-b from-[#0F2A22]/70 to-transparent text-on-surface-dark'
    : scrolled
      ? 'bg-surface/80 backdrop-blur-sm text-on-surface border-b border-outline-variant'
      : 'bg-surface text-on-surface border-b border-outline-variant'

  return (
    <header>
      {/* Desktop Header (80px) */}
      <div
        className={`hidden lg:flex items-center justify-between h-[80px] px-[60px] transition-all duration-300 ease-editorial ${
          isDesktopOverlay ? 'fixed top-0 left-0 right-0 z-40' : 'sticky top-0 z-40'
        } ${desktopBgClass}`}
      >
        <Link
          to="/"
          onClick={handleSameRouteClick('/')}
          className="text-headline-sm uppercase tracking-widest min-h-[44px] inline-flex items-center whitespace-nowrap"
        >
          <BrandMark size="md" />
        </Link>

        <nav aria-label="Primary Navigation" className="flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive =
              link.to === '/'
                ? pathname === '/'
                : pathname === link.to || pathname.startsWith(`${link.to}/`)

            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={handleSameRouteClick(link.to)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-body-md min-h-[44px] inline-flex items-center transition-colors ${
                  isActive
                    ? 'border-b border-muted-bronze pb-1'
                    : isDesktopOverlay
                      ? 'hover:text-on-surface-dark-muted'
                      : 'hover:text-bronze-deep'
                }`}
              >
                {link.label}
              </Link>
            )
          })}

          <Button variant="primary" size="header" onClick={handleEnquireClick}>
            Enquire
          </Button>
        </nav>
      </div>

      {/* Mobile Header (64px) */}
      <div
        className={`flex lg:hidden items-center justify-between h-[64px] px-5 transition-all duration-300 ease-editorial ${
          isMobileHome ? 'fixed top-0 left-0 right-0 z-40' : 'sticky top-0 z-40'
        } ${mobileBgClass}`}
      >
        {mobileVariant === 'home' ? (
          <Link
            to="/"
            onClick={handleSameRouteClick('/')}
            className="text-headline-sm uppercase tracking-widest min-h-[44px] inline-flex items-center whitespace-nowrap"
          >
            <BrandMark size="sm" />
          </Link>
        ) : (
          <Link
            to={backTo}
            className="inline-flex items-center gap-2 min-h-[44px] text-label-eyebrow text-on-surface"
          >
            <ArrowBackIcon className="w-4 h-4" />
            <span>{backLabel}</span>
          </Link>
        )}

        <button
          ref={menuTriggerRef}
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          aria-haspopup="dialog"
          className="w-[44px] h-[44px] inline-flex items-center justify-center rounded-sm"
        >
          <MenuIcon className="w-6 h-6" />
        </button>
      </div>
    </header>
  )
}
