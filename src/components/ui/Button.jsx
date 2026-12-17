import { Link } from 'react-router-dom'

const variantClasses = {
  primary:
    'bg-muted-bronze text-on-muted-bronze hover:brightness-[0.94] active:brightness-[0.88]',
  'secondary-light':
    'border border-on-surface text-on-surface bg-transparent hover:bg-surface-container-low active:bg-surface-container',
  'secondary-dark':
    'border border-on-surface-dark text-on-surface-dark bg-transparent hover:bg-surface-dark-elevated active:bg-outline-dark',
}

const sizeClasses = {
  cta: 'min-h-[52px] px-7',
  mobile: 'min-h-[48px] px-5',
  header: 'min-h-[44px] px-6',
}

export function Button({
  children,
  variant = 'primary',
  size = 'cta',
  to,
  href,
  external = false,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
}) {
  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-sm text-label-lg tracking-[0.12em] transition-all duration-200 ease-editorial select-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={baseClasses} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  }

  // When href is explicitly passed as undefined (e.g., unresolved placeholder), render inert link
  if (href === undefined && !onClick && type !== 'submit') {
    return (
      <a
        role="link"
        aria-disabled="true"
        tabIndex={0}
        aria-label={ariaLabel}
        onClick={(e) => e.preventDefault()}
        className={`${baseClasses} cursor-default`}
      >
        {children}
      </a>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        aria-label={ariaLabel}
        className={baseClasses}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      {children}
    </button>
  )
}
