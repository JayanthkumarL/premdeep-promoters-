import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowForwardIcon } from '../icons/Icons'
import { SiteLayout } from '../layout/SiteLayout'
import { FactBar } from '../sections/FactBar'
import { Gallery } from '../sections/Gallery'
import { Breadcrumb } from '../ui/Breadcrumb'
import { Eyebrow } from '../ui/Eyebrow'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { useDocumentMeta } from '../../utils/useDocumentMeta'

export function ProjectTemplate({ data, LightboxComponent = null }) {
  useDocumentMeta(data.metaTitle, data.metaDescription)

  const [lightboxIndex, setLightboxIndex] = useState(null)
  const openerRef = useRef(null)

  const handleOpenLightbox = (index) => {
    openerRef.current = document.activeElement
    setLightboxIndex(index)
  }

  return (
    <SiteLayout
      headerMode="overlay"
      mobileVariant="back"
      backLabel={data.backLabel}
      backTo={data.backTo}
    >
      {/* 1. Project Hero */}
      <section className="relative min-h-[540px] lg:min-h-[680px] flex flex-col justify-end px-5 lg:px-[60px] pt-28 pb-12 lg:pb-16 overflow-hidden bg-surface-dark text-on-surface-dark">
        <div className="absolute inset-0 overflow-hidden">
          <ResponsiveImage
            src={data.heroImage.src}
            srcSet={data.heroImage.srcSet}
            sizes="100vw"
            alt={data.heroImage.alt}
            width={data.heroImage.width}
            height={data.heroImage.height}
            priority
            className="w-full h-full object-cover animate-hero-zoom"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0F2A22]/75 via-[#0F2A22]/55 to-[#0F2A22]/85"
          />
        </div>

        <div className="relative z-10 max-w-container w-full mx-auto space-y-6">
          <Breadcrumb items={data.breadcrumbs} onDark />

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h1 className="text-headline-lg text-on-surface-dark max-w-3xl">
              {data.title}
            </h1>

            <span className="inline-flex items-center self-start lg:self-end bg-scrim/60 border border-muted-bronze text-on-surface-dark text-label-eyebrow px-4 py-2 rounded-sm">
              {data.status}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Fact Bar */}
      <FactBar facts={data.facts} />

      {/* 3. Overview (5-col serif lead + 6-col body) */}
      <section
        aria-label="Project Overview"
        className="bg-surface pt-[88px] lg:pt-[160px] px-5 lg:px-[60px]"
      >
        <div className="max-w-container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-headline-md text-on-surface">{data.overviewLead}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-body-lg text-on-surface-variant">{data.overviewBody}</p>
          </div>
        </div>
      </section>

      {/* 4. Gallery */}
      <Gallery
        mode={data.galleryMode}
        items={data.gallery}
        pullQuote={data.pullQuote}
        onOpenLightbox={handleOpenLightbox}
      />

      {/* 5. Next Project Row */}
      <section
        aria-label="Next Project"
        className="bg-surface-container-low border-t border-outline-variant px-5 lg:px-[60px] py-12 lg:py-20"
      >
        <div className="max-w-container mx-auto">
          <Link to={data.nextProject.to} className="group block">
            <Eyebrow className="mb-6">NEXT PROJECT</Eyebrow>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-4 aspect-[3/2] bg-surface-container overflow-hidden">
                <ResponsiveImage
                  src={data.nextProject.image.src}
                  srcSet={data.nextProject.image.srcSet}
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  alt={data.nextProject.image.alt}
                  width={data.nextProject.image.width}
                  height={data.nextProject.image.height}
                  className="w-full h-full object-cover editorial-image-hover"
                />
              </div>

              <div className="lg:col-span-8 flex items-center justify-between gap-4">
                <h2 className="text-display-lg text-on-surface">
                  <span className="editorial-underline">{data.nextProject.title}</span>
                </h2>
                <ArrowForwardIcon className="w-6 h-6 text-on-surface editorial-arrow shrink-0" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. Lightbox Overlay (wired in Phase 4) */}
      {LightboxComponent && lightboxIndex !== null && (
        <LightboxComponent
          items={data.gallery}
          initialIndex={lightboxIndex}
          locationLabel={data.lightboxLocation}
          onClose={() => setLightboxIndex(null)}
          returnFocusRef={openerRef}
        />
      )}
    </SiteLayout>
  )
}
