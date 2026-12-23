import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getContactLine, getTelHref, getWhatsAppHref } from '../../config/site'
import { scrollToElement, scrollToTop } from '../../utils/scroll'
import { CloseIcon } from '../icons/Icons'
import { BrandMark } from '../ui/BrandMark'
import { Button } from '../ui/Button'

const menuItems = [
  { label: 'Home', to: '/' },
  { label: 'Farm Houses', to: '/farm-houses' },
  { label: 'Commercial', to: '/commercial' },
  { label: 'Layouts', to: '/layouts' },
  { label: 'Future Development', to: '/future-development' },
  { label: 'Srinivas Reddy T Complex', to: '/srinivas-reddy-complex' },
]

export function MobileMenu({ isOpen, onClose, returnFocusRef }) {
  const { pathname } = useLocation()
  const closeButtonRef = useRef(null)
  const containerRef = useRef(null)
  const prevPathnameRef = useRef(pathname)

  // Close automatically on route change
  useEffect(() => {
    if (prevPathnameRef.current !== pathname && isOpen) {
      onClose()
    }
    prevPathnameRef.current = pathname
  }, [pathname, isOpen, onClose])

  // Body scroll lock, Esc key, focus management & focus trap
  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 0)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }

      if (e.key === 'Tab' && containerRef.current) {
        const focusables = containerRef.current.querySelectorAll(
          'a[href], a[tabindex="0"], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const triggerEl = returnFocusRef?.current

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (triggerEl && typeof triggerEl.focus === 'function') {
        triggerEl.focus()
      }
    }
  }, [isOpen, onClose, returnFocusRef])

  if (!isOpen) return null

  const telHref = getTelHref()
  const whatsappHref = getWhatsAppHref(true)

  const handleContactClick = () => {
    onClose()
    window.setTimeout(() => {
      scrollToElement('contact')
    }, 50)
  }

  const handleLinkClick = (to) => (e) => {
    onClose()
    if (pathname === to) {
      e.preventDefault()
      window.setTimeout(() => scrollToTop(true), 50)
    }
  }

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 bg-surface-dark text-on-surface-dark flex flex-col justify-between px-5 py-4 overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between min-h-[44px]">
        <Link
          to="/"
          onClick={handleLinkClick('/')}
          className="text-headline-sm uppercase tracking-widest min-h-[44px] inline-flex items-center whitespace-nowrap"
        >
          <BrandMark size="sm" />
        </Link>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="w-[44px] h-[44px] inline-flex items-center justify-center border border-outline-dark rounded-sm text-on-surface-dark"
        >
          <CloseIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Centre Navigation */}
      <nav aria-label="Mobile Menu Links" className="my-auto py-8">
        <ul className="space-y-4">
          {menuItems.map((item) => {
            const isActive =
              item.to === '/'
                ? pathname === '/'
                : pathname === item.to || pathname.startsWith(`${item.to}/`)

            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={handleLinkClick(item.to)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-display-lg block py-1 transition-colors ${
                    isActive
                      ? 'text-muted-bronze'
                      : 'text-on-surface-dark hover:text-muted-bronze'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
          <li>
            <button
              type="button"
              onClick={handleContactClick}
              className="text-display-lg block py-1 text-left text-on-surface-dark hover:text-muted-bronze transition-colors"
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>

      {/* Bottom Direct Enquiries */}
      <div className="border-t border-outline-dark pt-6 pb-2 space-y-4">
        <p className="text-label-eyebrow text-muted-bronze">DIRECT ENQUIRIES</p>
        <p className="text-body-md text-on-surface-dark-muted">{getContactLine()}</p>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="primary" size="mobile" href={telHref} className="w-full">
            Call
          </Button>
          <Button
            variant="secondary-dark"
            size="mobile"
            href={whatsappHref}
            external={Boolean(whatsappHref)}
            className="w-full"
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </div>
  )
}
