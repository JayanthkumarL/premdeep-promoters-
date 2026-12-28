import { Link } from 'react-router-dom'
import { ArrowForwardIcon } from '../components/icons/Icons'
import { SiteLayout } from '../components/layout/SiteLayout'
import { HeroSection } from '../components/sections/HeroSection'
import { HowWeWork } from '../components/sections/HowWeWork'
import { ProjectCard } from '../components/sections/ProjectCard'
import { Eyebrow } from '../components/ui/Eyebrow'
import { ResponsiveImage } from '../components/ui/ResponsiveImage'
import { getDirectionsHref, siteConfig } from '../config/site'
import { homeContent } from '../content/home'
import { useDocumentMeta } from '../utils/useDocumentMeta'

export function HomePage() {
  useDocumentMeta(homeContent.metaTitle, homeContent.metaDescription)

  const directionsHref = getDirectionsHref()

  return (
    <SiteLayout headerMode="overlay" mobileVariant="home">
      {/* 1. Scroll-Linked Hero Reveal */}
      <HeroSection />

      {/* 2. Statement */}
      <section className="bg-surface py-[88px] lg:py-[160px] px-5 lg:px-[60px]">
        <div className="max-w-container mx-auto">
          <div className="w-[48px] lg:w-[64px] h-px bg-muted-bronze mb-8" aria-hidden="true" />
          <Eyebrow className="mb-5">WELCOME</Eyebrow>
          <p className="text-body-lg text-on-surface max-w-5xl text-justify leading-relaxed">
            {homeContent.statement}
          </p>
        </div>
      </section>

      {/* 3. Our Office */}
      <section
        aria-labelledby="office-heading"
        className="bg-surface-container-low py-[88px] lg:py-[120px] px-5 lg:px-[60px]"
      >
        <div className="max-w-container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-5">
              <Eyebrow className="mb-3">{homeContent.office.eyebrow}</Eyebrow>
              <h2 id="office-heading" className="text-headline-lg text-on-surface">
                {homeContent.office.heading}
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-body-lg text-on-surface-variant max-w-2xl">
              {homeContent.office.description}
            </p>
          </div>

          <div className="mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-12 gap-x-3 gap-y-5 lg:gap-x-5 lg:gap-y-6">
            {homeContent.office.gallery.map((image) => (
              <figure key={image.src} className={image.gridClass}>
                <div className={`editorial-frame group bg-surface-container ${image.frameClass}`}>
                  <ResponsiveImage
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="editorial-image-hover h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-body-sm text-on-surface-variant">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 border-t border-outline-variant pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-label-eyebrow text-bronze-deep mb-2">ADDRESS</p>
                <p className="text-body-md text-on-surface">{siteConfig.address}</p>
              </div>
              <div>
                <p className="text-label-eyebrow text-bronze-deep mb-2">HOURS</p>
                <p className="text-body-md text-on-surface">{siteConfig.hours}</p>
              </div>
            </div>
            <div className="editorial-frame lg:col-span-7 border border-outline-variant bg-surface">
              <div className="p-4 lg:p-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div className="space-y-2">
                  <p className="text-label-eyebrow text-bronze-deep">LOCATION MAP</p>
                  <p className="text-body-md text-on-surface-variant">
                    {siteConfig.mapEmbedLabel}
                  </p>
                </div>
                {directionsHref ? (
                  <a
                    href={directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] text-label-lg text-on-surface group shrink-0"
                  >
                    <span className="editorial-underline">Directions</span>
                    <ArrowForwardIcon className="w-4 h-4 editorial-arrow" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 min-h-[44px] text-label-lg text-on-surface-variant">
                    Directions unavailable
                  </span>
                )}
              </div>
              <iframe
                title={`Map showing ${siteConfig.mapEmbedLabel}`}
                src={siteConfig.mapEmbedUrl}
                className="block w-full h-[280px] lg:h-[360px] border-t border-outline-variant"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Projects */}
      <section
        id="featured-projects"
        aria-labelledby="featured-projects-heading"
        className="scroll-mt-[64px] lg:scroll-mt-[80px] bg-surface py-16 lg:py-24 px-5 lg:px-[60px]"
      >
        <div className="max-w-container mx-auto">
          <div className="border-b border-outline-variant pb-4 mb-8 flex items-baseline justify-between gap-4">
            <Eyebrow>
              {homeContent.featuredSection.eyebrow}
            </Eyebrow>
            <Link
              to={homeContent.featuredSection.viewAllTo}
              className="inline-flex items-center gap-2 min-h-[44px] text-label-lg text-on-surface group"
            >
              <span className="editorial-underline">
                {homeContent.featuredSection.viewAllLabel}
              </span>
              <ArrowForwardIcon className="w-4 h-4 editorial-arrow" />
            </Link>
          </div>

          <div className="mb-10 lg:mb-12 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
            <h2
              id="featured-projects-heading"
              className="lg:col-span-6 text-headline-lg text-on-surface"
            >
              {homeContent.featuredSection.heading}
            </h2>
            <p className="lg:col-span-5 lg:col-start-8 text-body-lg text-on-surface-variant max-w-2xl">
              {homeContent.featuredSection.intro}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-12">
            {homeContent.featuredSection.cards.map((card) => (
              <ProjectCard key={card.to} {...card} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Full-Bleed Image Break */}
      <section className="relative min-h-[540px] flex items-center px-5 lg:px-[60px] py-20 overflow-hidden bg-surface-dark text-on-surface-dark">
        <div className="absolute inset-0">
          <ResponsiveImage
            src={homeContent.fullBleedBreak.image.src}
            alt={homeContent.fullBleedBreak.image.alt}
            width={homeContent.fullBleedBreak.image.width}
            height={homeContent.fullBleedBreak.image.height}
            sizes="100vw"
            className="w-full h-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-scrim/65" />
        </div>

        <div className="relative z-10 max-w-container w-full mx-auto">
          <Eyebrow onDark className="mb-4">
            {homeContent.fullBleedBreak.eyebrow}
          </Eyebrow>
          <h2 className="text-display-lg text-on-surface-dark max-w-3xl">
            {homeContent.fullBleedBreak.heading}
          </h2>
        </div>
      </section>

      {/* 6. How We Work */}
      <HowWeWork
        eyebrow={homeContent.howWeWork.eyebrow}
        heading={homeContent.howWeWork.heading}
        steps={homeContent.howWeWork.steps}
      />
    </SiteLayout>
  )
}
