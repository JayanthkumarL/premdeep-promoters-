import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../../config/site'
import { CloseIcon, PlayArrowIcon } from '../icons/Icons'
import { ResponsiveImage } from '../ui/ResponsiveImage'

export function VideoPoster({ poster }) {
  const [modalOpen, setModalOpen] = useState(false)
  const closeBtnRef = useRef(null)
  const videoUrl = siteConfig.walkthroughVideoUrl?.trim()
  const isConfigured = Boolean(videoUrl)

  useEffect(() => {
    if (!modalOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 0)
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setModalOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [modalOpen])

  return (
    <section
      aria-label="Project Walkthrough"
      className="bg-surface pb-[88px] lg:pb-[160px] px-5 lg:px-[60px]"
    >
      <div className="max-w-container mx-auto">
        <div
          className={`relative aspect-[16/9] max-h-[640px] w-full overflow-hidden bg-surface-dark ${
            isConfigured ? 'group cursor-pointer' : ''
          }`}
        >
          <ResponsiveImage
            src={poster.src}
            alt={poster.alt}
            width={poster.width}
            height={poster.height}
            sizes="100vw"
            className={`w-full h-full object-cover ${
              isConfigured ? 'editorial-image-hover' : ''
            }`}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-scrim/55" />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            {isConfigured ? (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                aria-label="Watch walkthrough"
                className="flex flex-col items-center gap-4 text-on-surface-dark"
              >
                <span className="w-[72px] h-[72px] rounded-full border border-on-surface-dark flex items-center justify-center transition-colors group-hover:border-muted-bronze">
                  <PlayArrowIcon className="w-6 h-6 translate-x-0.5" />
                </span>
                <span className="text-label-lg text-on-surface-dark">
                  Watch walkthrough
                </span>
              </button>
            ) : (
              <button
                type="button"
                aria-disabled="true"
                onClick={(e) => e.preventDefault()}
                className="flex flex-col items-center gap-4 text-on-surface-dark cursor-default"
              >
                <span className="w-[72px] h-[72px] rounded-full border border-on-surface-dark/80 flex items-center justify-center">
                  <PlayArrowIcon className="w-6 h-6 translate-x-0.5" />
                </span>
                <span className="text-label-lg text-on-surface-dark">
                  Watch walkthrough
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {isConfigured && modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project Walkthrough Video"
          className="fixed inset-0 z-50 bg-surface-dark/95 flex items-center justify-center p-5 lg:p-12"
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setModalOpen(false)}
            aria-label="Close video player"
            className="absolute top-5 right-5 w-[44px] h-[44px] inline-flex items-center justify-center border border-outline-dark rounded-sm text-on-surface-dark"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
          <video
            src={videoUrl}
            controls
            autoPlay
            className="max-w-5xl w-full max-h-[80vh] bg-black"
          />
        </div>
      )}
    </section>
  )
}
