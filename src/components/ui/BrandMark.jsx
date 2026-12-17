import { siteConfig } from '../../config/site'

export function BrandMark({ size = 'md' }) {
  const imgSizeClass = size === 'sm' ? 'h-7 w-auto' : 'h-8 w-auto'
  return (
    <span className="inline-flex items-center gap-1.5 lg:gap-2 whitespace-nowrap">
      <img
        src="/images/premdeep-logo-sm.png"
        alt=""
        aria-hidden="true"
        width={99}
        height={128}
        className={`${imgSizeClass} shrink-0 object-contain`}
      />
      <span>{siteConfig.brandName}</span>
    </span>
  )
}
