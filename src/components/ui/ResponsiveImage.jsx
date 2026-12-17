import { useEffect } from 'react'

/**
 * Shared image component enforcing fixed dimensions, lazy loading by default,
 * and eager preloading for above-the-fold hero photography.
 */
export function ResponsiveImage({
  src,
  alt,
  width,
  height,
  srcSet,
  sizes = '100vw',
  priority = false,
  className = 'w-full h-full object-cover',
}) {
  useEffect(() => {
    if (!priority) return
    const existing = document.querySelector(`link[rel="preload"][href="${src}"]`)
    if (existing) return

    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.href = src
    if (srcSet) link.setAttribute('imagesrcset', srcSet)
    if (sizes) link.setAttribute('imagesizes', sizes)
    document.head.appendChild(link)

    return () => {
      link.remove()
    }
  }, [priority, src, srcSet, sizes])

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
    />
  )
}
