export function Eyebrow({ children, onDark = false, className = '' }) {
  return (
    <p
      className={`text-label-eyebrow ${
        onDark ? 'text-muted-bronze' : 'text-bronze-deep'
      } ${className}`}
    >
      {children}
    </p>
  )
}
