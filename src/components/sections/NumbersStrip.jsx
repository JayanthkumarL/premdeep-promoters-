import { siteConfig } from '../../config/site'

export function NumbersStrip() {
  return (
    <section
      aria-label="Practice Figures"
      className="bg-surface-container-low border-t border-b border-outline-variant px-5 lg:px-[60px]"
    >
      <div className="max-w-container mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-outline-variant">
        {siteConfig.stats.map((stat, idx) => (
          <div
            key={stat.label}
            className={`py-8 lg:py-12 ${
              idx % 2 === 0 ? 'pr-4' : 'pl-4'
            } ${idx === 0 ? 'lg:pr-8' : 'lg:px-8'} ${idx === 1 ? 'border-t-0' : ''}`}
          >
            <p className="text-numeral-lg text-bronze-deep">{stat.value}</p>
            <p className="text-label-eyebrow text-on-surface-variant mt-3">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
