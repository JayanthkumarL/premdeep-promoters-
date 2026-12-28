import { useEffect, useRef, useState } from 'react'
import { homeContent } from '../../content/home'
import { getWhatsAppHref } from '../../config/site'
import { prefersReducedMotion } from '../../utils/scroll'
import { ArrowForwardIcon } from '../icons/Icons'
import { Button } from '../ui/Button'
import { Eyebrow } from '../ui/Eyebrow'

function HeroSlideImage({ slide, isFirst, isActive }) {
  const imgProps = {
    alt: isActive ? slide.alt : '',
    'aria-hidden': !isActive || undefined,
    width: slide.width,
    height: slide.height,
    loading: isFirst ? 'eager' : 'lazy',
    decoding: isFirst ? 'sync' : 'async',
    fetchPriority: isFirst ? 'high' : 'auto',
    className: `w-full h-full object-cover ${slide.objectPosition ?? 'object-center'} ${
      isFirst ? 'animate-hero-zoom' : ''
    }`,
  }

  if (slide.artDirected) {
    return (
      <picture className="block w-full h-full">
        <source
          media="(min-width: 640px)"
          type="image/avif"
          srcSet={slide.artDirected.tablet.avif}
          sizes="100vw"
        />
        <source
          media="(min-width: 640px)"
          type="image/webp"
          srcSet={slide.artDirected.tablet.webp}
          sizes="100vw"
        />
        <source
          media="(min-width: 640px)"
          type="image/jpeg"
          srcSet={slide.artDirected.tablet.jpg}
          sizes="100vw"
        />
        <source type="image/avif" srcSet={slide.artDirected.mobile.avif} sizes="100vw" />
        <source type="image/webp" srcSet={slide.artDirected.mobile.webp} sizes="100vw" />
        <img
          src={slide.artDirected.fallback}
          srcSet={slide.artDirected.mobile.jpg}
          sizes="100vw"
          {...imgProps}
        />
      </picture>
    )
  }

  return (
    <picture className="block w-full h-full">
      {slide.sources.avif && (
        <source type="image/avif" srcSet={slide.sources.avif} sizes="100vw" />
      )}
      {slide.sources.webp && (
        <source type="image/webp" srcSet={slide.sources.webp} sizes="100vw" />
      )}
      {slide.sources.jpg && (
        <source type="image/jpeg" srcSet={slide.sources.jpg} sizes="100vw" />
      )}
      <img
        src={slide.sources.fallback}
        sizes="100vw"
        {...imgProps}
      />
    </picture>
  )
}

export function HeroSection() {
  const whatsappHref = getWhatsAppHref(true)
  const wrapperRef = useRef(null)
  const backgroundMediaRef = useRef(null)
  const dimLayerRef = useRef(null)
  const textLayerRef = useRef(null)
  const isScrollingRevealRef = useRef(false)

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  )
  const [activeIndex, setActiveIndex] = useState(0)

  const visibleSlides = homeContent.hero.slides.filter((slide) =>
    isDesktop ? !slide.mobileAndTabletOnly : !slide.desktopOnly,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      setIsDesktop(mq.matches)
      setActiveIndex(0)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Slideshow autoplay: pauses once user starts scrolling, disabled on reduced motion
  useEffect(() => {
    if (prefersReducedMotion() || visibleSlides.length <= 1) return

    const timer = window.setInterval(() => {
      if (!isScrollingRevealRef.current) {
        setActiveIndex((idx) => (idx + 1) % visibleSlides.length)
      }
    }, 5000)

    return () => window.clearInterval(timer)
  }, [visibleSlides.length])

  // Native passive scroll + requestAnimationFrame throttle for scroll-linked hero effects
  useEffect(() => {
    if (prefersReducedMotion()) {
      isScrollingRevealRef.current = true
      return
    }

    let rafId = null

    const updateReveal = () => {
      rafId = null
      const wrap = wrapperRef.current
      if (!wrap) return

      const rect = wrap.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      const progress =
        scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 1

      isScrollingRevealRef.current = progress > 0.02

      const linearTextProgress = Math.min(1, Math.max(0, (progress - 0.15) / 0.65))
      const textProgress =
        linearTextProgress * linearTextProgress * (3 - 2 * linearTextProgress)
      const textTranslateY = (1 - textProgress) * 24
      const backgroundProgress = Math.min(1, Math.max(0, (progress - 0.12) / 0.68))

      if (backgroundMediaRef.current) {
        backgroundMediaRef.current.style.filter = `blur(${(backgroundProgress * 0.8).toFixed(2)}px)`
        backgroundMediaRef.current.style.transform = `scale(${(1 + backgroundProgress * 0.012).toFixed(4)})`
      }
      if (dimLayerRef.current) {
        dimLayerRef.current.style.opacity = String(
          Math.min(1, Math.max(0, (progress - 0.08) / 0.72)),
        )
      }
      if (textLayerRef.current) {
        textLayerRef.current.style.opacity = String(textProgress)
        textLayerRef.current.style.transform = `translate3d(0, ${textTranslateY.toFixed(1)}px, 0)`
        textLayerRef.current.style.pointerEvents = textProgress > 0.35 ? 'auto' : 'none'
      }
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateReveal)
      }
    }

    updateReveal()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      ref={wrapperRef}
      aria-label="Hero"
      className="hero-sticky-wrap relative bg-surface-dark text-on-surface-dark"
    >
      <div
        className="hero-sticky-inner sticky top-0 w-full overflow-hidden flex flex-col justify-center px-5 sm:px-8 lg:px-[60px] pt-[calc(76px+env(safe-area-inset-top))] pb-[calc(88px+env(safe-area-inset-bottom))] lg:pb-16"
      >
        {/* Slideshow Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div ref={backgroundMediaRef} className="hero-background-media absolute inset-0">
            {visibleSlides.map((slide, idx) => {
              const isActive = idx === activeIndex
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-editorial ${
                    isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <HeroSlideImage slide={slide} isFirst={idx === 0} isActive={isActive} />
                </div>
              )
            })}
          </div>

          {/* Light top scrim on initial load so transparent navbar stays readable */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0F2A22]/55 to-transparent pointer-events-none"
          />

          {/* Scroll-linked dark gradient scrim for guaranteed >=4.5:1 / >=3:1 text contrast */}
          <div
            ref={dimLayerRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="hero-dim-layer absolute inset-0 bg-gradient-to-b from-[#0F2A22]/45 via-[#0F2A22]/75 to-[#0F2A22]/92 pointer-events-none"
          />
        </div>

        {/* Scroll-revealed Headline, Subtitle & CTAs (always in DOM for a11y & SEO) */}
        <div className="relative z-10 max-w-container w-full mx-auto flex flex-col items-center justify-center">
          <div
            ref={textLayerRef}
            style={{ opacity: 0, transform: 'translate3d(0, 24px, 0)', pointerEvents: 'none' }}
            className="hero-text-layer mx-auto w-full max-w-5xl text-center"
          >
            <Eyebrow onDark className="hidden lg:block mb-5">
              {homeContent.hero.eyebrowDesktop}
            </Eyebrow>
            <Eyebrow onDark className="lg:hidden mb-3">
              {homeContent.hero.eyebrowMobile}
            </Eyebrow>

            <h1 className="hero-reveal-heading text-on-surface-dark text-balance">
              {homeContent.hero.heading}
            </h1>

            <p className="text-body-lg text-on-surface-dark-muted mt-5 lg:mt-7 mx-auto max-w-2xl text-balance">
              {homeContent.hero.subtitle}
            </p>

            <div className="flex flex-col lg:flex-row items-center justify-center gap-3 lg:gap-6 mt-8 lg:mt-10">
              <Button
                variant="primary"
                size="mobile"
                to="/#featured-projects"
                className="w-auto px-6 shadow-[0_8px_24px_rgba(0,0,0,0.24)]"
              >
                {homeContent.hero.primaryCta}
              </Button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 text-label-lg text-on-surface-dark group drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
              >
                <span className="editorial-underline">{homeContent.hero.secondaryCta}</span>
                <ArrowForwardIcon className="w-4 h-4 editorial-arrow" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
