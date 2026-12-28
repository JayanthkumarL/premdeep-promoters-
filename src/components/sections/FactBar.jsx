export function FactBar({ facts, className = '' }) {
  const desktopGridClass = {
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
  }[facts.length] ?? 'lg:grid-cols-4'

  return (
    <section
      aria-label="Project Facts"
      className={`border-t border-b border-outline-variant bg-surface px-5 lg:px-[60px] ${className}`}
    >
      <div className={`max-w-container mx-auto grid grid-cols-2 ${desktopGridClass} divide-y lg:divide-y-0 lg:divide-x divide-outline-variant`}>
        {facts.map((fact, idx) => (
          <div
            key={fact.label}
            className={`py-6 lg:py-8 ${
              idx % 2 === 0 ? 'pr-4' : 'pl-4'
            } ${idx === 0 ? 'lg:pr-8' : 'lg:px-8'} ${idx === 1 ? 'border-t-0' : ''}`}
          >
            <p className="text-label-eyebrow text-bronze-deep mb-2">{fact.label}</p>
            <p className="font-serif text-[20px] leading-[28px] tracking-[0.2px] text-on-surface">
              {fact.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
