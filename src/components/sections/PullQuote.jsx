export function PullQuote({ quote, className = '' }) {
  return (
    <blockquote className={`space-y-6 ${className}`}>
      <div className="w-12 h-px bg-muted-bronze" aria-hidden="true" />
      <p className="text-display-lg text-on-surface">{quote}</p>
    </blockquote>
  )
}
