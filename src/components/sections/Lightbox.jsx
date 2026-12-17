import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowBackIcon, ArrowForwardIcon, CloseIcon } from '../icons/Icons'

export function Lightbox({
  items,
  initialIndex = 0,
  locationLabel,
  onClose,
  returnFocusRef,
}) {
  const total = items?.length ?? 0
  const [currentIndex, setCurrentIndex] = useState(() =>
    Math.min(Math.max(0, initialIndex), Math.max(0, total - 1)),
  )
  const containerRef = useRef(null)
  const closeButtonRef = useRef(null)
  const touchStartXRef = useRef(null)
  const touchStartYRef = useRef(null)

  const isSingle = total <= 1

  const goPrev = useCallback(() => {
    if (isSingle) return
    setCurrentIndex((idx) => (idx - 1 + total) % total)
  }, [isSingle, total])

  const goNext = useCallback(() => {
    if (isSingle) return
    setCurrentIndex((idx) => (idx + 1) % total)
  }, [isSingle, total])

  // Preload neighbouring images
  useEffect(() => {
    if (isSingle || !items) return
    const prevItem = items[(currentIndex - 1 + total) % total]
    const nextItem = items[(currentIndex + 1) % total]
    for (const candidate of [prevItem, nextItem]) {
      if (candidate?.image?.src) {
        const img = new window.Image()
        img.src = candidate.image.src
      }
    }
  }, [currentIndex, isSingle, items, total])

  // Body scroll lock, keyboard navigation, focus trap & return focus
  useEffect(() => {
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

      if (!isSingle && e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
        return
      }

      if (!isSingle && e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
        return
      }

      if (e.key === 'Tab' && containerRef.current) {
        const focusables = containerRef.current.querySelectorAll(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
    const openerEl = returnFocusRef?.current

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (openerEl && typeof openerEl.focus === 'function') {
        openerEl.focus()
      }
    }
  }, [goNext, goPrev, isSingle, onClose, returnFocusRef])

  if (!items || total === 0) return null

  const currentItem = items[currentIndex]

  const handleTouchStart = (e) => {
    if (isSingle || e.touches.length !== 1) return
    touchStartXRef.current = e.touches[0].clientX
    touchStartYRef.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e) => {
    if (isSingle || touchStartXRef.current === null || touchStartYRef.current === null) return
    const endX = e.changedTouches[0].clientX
    const endY = e.changedTouches[0].clientY
    const deltaX = endX - touchStartXRef.current
    const deltaY = endY - touchStartYRef.current
    touchStartXRef.current = null
    touchStartYRef.current = null

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goNext()
      } else {
        goPrev()
      }
    }
  }

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery lightbox"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 bg-surface-dark text-on-surface-dark flex flex-col justify-between px-5 lg:px-[60px] py-4 lg:py-6"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between min-h-[44px]">
        <div className="min-w-[60px]">
          {!isSingle && (
            <span className="text-body-md tabular-nums text-on-surface-dark-muted">
              {currentIndex + 1} / {total}
            </span>
          )}
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo lightbox"
          className="w-[44px] h-[44px] inline-flex items-center justify-center border border-outline-dark rounded-sm text-on-surface-dark hover:border-muted-bronze transition-colors"
        >
          <CloseIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Centre Image + Controls */}
      <div className="flex-1 flex flex-col items-center justify-center py-4 min-h-0">
        <div className="relative w-full max-w-container flex items-center justify-center gap-4 lg:gap-8">
          {!isSingle && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="hidden lg:inline-flex w-[44px] h-[44px] shrink-0 items-center justify-center border border-outline-dark rounded-sm text-on-surface-dark hover:border-muted-bronze transition-colors"
            >
              <ArrowBackIcon className="w-5 h-5" />
            </button>
          )}

          <div className="flex-1 flex items-center justify-center min-w-0">
            <img
              src={currentItem.image.src}
              srcSet={currentItem.image.srcSet}
              sizes="100vw"
              alt={currentItem.image.alt}
              className="w-full max-w-5xl aspect-[4/5] lg:aspect-auto lg:max-h-[75vh] object-contain"
            />
          </div>

          {!isSingle && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="hidden lg:inline-flex w-[44px] h-[44px] shrink-0 items-center justify-center border border-outline-dark rounded-sm text-on-surface-dark hover:border-muted-bronze transition-colors"
            >
              <ArrowForwardIcon className="w-5 h-5" />
            </button>
          )}
        </div>

        {!isSingle && (
          <div className="mt-4 flex items-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="lg:hidden w-[44px] h-[44px] inline-flex items-center justify-center border border-outline-dark rounded-sm text-on-surface-dark"
            >
              <ArrowBackIcon className="w-4 h-4" />
            </button>
            <p className="text-label-eyebrow text-on-surface-dark-muted">
              SWIPE OR USE ARROWS
            </p>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="lg:hidden w-[44px] h-[44px] inline-flex items-center justify-center border border-outline-dark rounded-sm text-on-surface-dark"
            >
              <ArrowForwardIcon className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Bottom Hairline Footer */}
      <div className="border-t border-outline-dark pt-4 flex flex-col gap-1 max-w-container w-full mx-auto">
        {locationLabel && (
          <p className="text-label-eyebrow text-muted-bronze">{locationLabel}</p>
        )}
        <p className="text-headline-sm text-on-surface-dark">{currentItem.caption}</p>
      </div>
    </div>
  )
}
