import { Link, useLocation } from 'react-router-dom'
import { getMailtoHref, getTelHref, siteConfig } from '../../config/site'
import { scrollToTop } from '../../utils/scroll'
import { ArrowUpIcon } from '../icons/Icons'
import { BrandMark } from '../ui/BrandMark'
import { Eyebrow } from '../ui/Eyebrow'

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'Farm Houses', to: '/farm-houses' },
  { label: 'Commercial', to: '/commercial' },
  { label: 'Layouts', to: '/layouts' },
  { label: 'Future Development', to: '/future-development' },
  { label: 'Srinivas Reddy T Complex', to: '/srinivas-reddy-complex' },
]

const projectLinks = [
  { label: 'Farm House Development', to: '/projects/farm-house-development' },
  { label: 'Sai Arcade', to: '/projects/sai-arcade' },
  { label: 'Sathya Sai Baba Layout', to: '/projects/sathya-sai-baba-layout' },
  { label: 'Prashanthinikethana Layout', to: '/projects/prashanthinikethana-layout' },
  { label: 'Narsapura Layout', to: '/projects/narsapura-layout' },
  { label: 'Srinivas Reddy T Complex', to: '/projects/srinivas-reddy-complex' },
  { label: 'Future Development', to: '/future-development' },
]

export function Footer() {
  const { pathname } = useLocation()
  const telHref = getTelHref()
  const mailtoHref = getMailtoHref()

  const handleSameRouteClick = (to) => (e) => {
    if (pathname === to) {
      e.preventDefault()
      scrollToTop(true)
    }
  }

  return (
    <footer className="bg-surface-dark text-on-surface-dark border-t border-outline-dark px-5 lg:px-[60px] pt-16 pb-10">
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6">
          {/* Col 1 (span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              onClick={handleSameRouteClick('/')}
              className="inline-flex items-center min-h-[44px] text-headline-sm uppercase tracking-widest text-on-surface-dark hover:text-muted-bronze transition-colors"
            >
              <BrandMark size="md" />
            </Link>
            <p className="text-body-md text-on-surface-dark-muted max-w-sm">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Col 2 (span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <Eyebrow onDark>EXPLORE</Eyebrow>
            <ul className="space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={handleSameRouteClick(link.to)}
                    className="inline-flex items-center min-h-[44px] text-body-md text-on-surface-dark-muted hover:text-on-surface-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 (span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <Eyebrow onDark>PROJECTS</Eyebrow>
            <ul className="space-y-2">
              {projectLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={handleSameRouteClick(link.to)}
                    className="inline-flex items-center min-h-[44px] text-body-md text-on-surface-dark-muted hover:text-on-surface-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 (span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <Eyebrow onDark>CONTACT</Eyebrow>
            <ul className="space-y-2 text-body-md text-on-surface-dark-muted">
              <li>
                {telHref ? (
                  <a
                    href={telHref}
                    className="inline-flex items-center min-h-[44px] hover:text-on-surface-dark transition-colors"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                ) : (
                  <a
                    role="link"
                    aria-disabled="true"
                    tabIndex={0}
                    onClick={(e) => e.preventDefault()}
                    className="inline-flex items-center min-h-[44px] cursor-default"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                )}
              </li>
              <li>
                {mailtoHref ? (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center min-h-[44px] hover:text-on-surface-dark transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                ) : (
                  <a
                    role="link"
                    aria-disabled="true"
                    tabIndex={0}
                    onClick={(e) => e.preventDefault()}
                    className="inline-flex items-center min-h-[44px] cursor-default"
                  >
                    {siteConfig.email}
                  </a>
                )}
              </li>
              <li className="min-h-[44px] flex items-center">{siteConfig.address}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="border-t border-outline-dark mt-14 pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-body-md text-on-surface-dark-muted">
          <p>© Premdeep Promoters. All rights reserved.</p>
          <div className="flex items-center justify-between lg:justify-end gap-6">
            <p>{siteConfig.locationLabel}</p>
            <button
              type="button"
              onClick={() => scrollToTop(true)}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 min-h-[44px] text-label-eyebrow text-on-surface-dark-muted hover:text-on-surface-dark transition-colors group"
            >
              <span>BACK TO TOP</span>
              <ArrowUpIcon className="w-4 h-4 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
