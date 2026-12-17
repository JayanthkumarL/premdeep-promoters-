import { Fragment } from 'react'
import { Link } from 'react-router-dom'

export function Breadcrumb({ items, onDark = false, className = '' }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={`flex flex-wrap items-center gap-2 text-label-eyebrow ${
          onDark ? 'text-on-surface-dark-muted' : 'text-bronze-deep'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <Fragment key={item.label}>
              {idx > 0 && (
                <li aria-hidden="true" className="opacity-60">
                  /
                </li>
              )}
              <li>
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className={`inline-flex items-center min-h-[44px] transition-colors ${
                      onDark
                        ? 'hover:text-on-surface-dark'
                        : 'hover:text-on-surface'
                    }`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={onDark ? 'text-on-surface-dark' : 'text-on-surface'}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
