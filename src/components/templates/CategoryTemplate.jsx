import { Link } from 'react-router-dom'
import { ArrowForwardIcon } from '../icons/Icons'
import { SiteLayout } from '../layout/SiteLayout'
import { FactBar } from '../sections/FactBar'
import { Breadcrumb } from '../ui/Breadcrumb'
import { Eyebrow } from '../ui/Eyebrow'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { useDocumentMeta } from '../../utils/useDocumentMeta'

export function CategoryTemplate({ data }) {
  useDocumentMeta(data.metaTitle, data.metaDescription)

  return (
    <SiteLayout
      headerMode="solid"
      mobileVariant="back"
      backLabel={data.backLabel}
      backTo={data.backTo}
    >
      {/* Compact Hero */}
      <section className="bg-surface pt-10 lg:pt-16 pb-12 lg:pb-16 px-5 lg:px-[60px]">
        <div className="max-w-container mx-auto">
          <Breadcrumb items={data.breadcrumbs} className="mb-6" />

          <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-6 border-b border-outline-variant pb-10">
            <h1 className="text-headline-lg text-on-surface">{data.title}</h1>
            <p className="text-body-lg text-on-surface-variant lg:text-right max-w-md">
              {data.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Project Split (Single-project categories) */}
      {data.featuredProject && (
        <section className="bg-surface pb-[88px] lg:pb-[120px] px-5 lg:px-[60px]">
          <div className="max-w-container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <Link
              to={data.featuredProject.to}
              className="lg:col-span-8 group block overflow-hidden bg-surface-container aspect-[3/2]"
            >
              <ResponsiveImage
                src={data.featuredProject.image.src}
                srcSet={data.featuredProject.image.srcSet}
                sizes="(min-width: 1024px) 66vw, 100vw"
                alt={data.featuredProject.image.alt}
                width={data.featuredProject.image.width}
                height={data.featuredProject.image.height}
                priority
                className={`w-full h-full object-cover editorial-image-hover ${
                  data.featuredProject.image.imgClassName ?? ''
                }`}
              />
            </Link>

            <div className="lg:col-span-4 space-y-5">
              <Eyebrow>{data.featuredProject.eyebrow}</Eyebrow>
              <h2 className="text-display-lg text-on-surface">
                {data.featuredProject.title}
              </h2>
              <p className="text-body-md text-on-surface-variant">
                {data.featuredProject.summary}
              </p>
              <div className="pt-2">
                <Link
                  to={data.featuredProject.to}
                  className="inline-flex items-center gap-2 min-h-[44px] text-label-lg text-on-surface group"
                >
                  <span className="editorial-underline">View project</span>
                  <ArrowForwardIcon className="w-4 h-4 editorial-arrow" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Fact Bar */}
      {data.facts && <FactBar facts={data.facts} />}

      {/* Site Studies */}
      {data.siteStudies && (
        <section className="bg-surface py-[88px] lg:py-[160px] px-5 lg:px-[60px]">
          <div className="max-w-container mx-auto">
            <div className="border-b border-outline-variant pb-4 mb-10 flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2">
              <Eyebrow>{data.siteStudies.eyebrow}</Eyebrow>
              <h2 className="text-headline-md text-on-surface">
                {data.siteStudies.heading}
              </h2>
            </div>

            <div
              className={`grid grid-cols-1 md:grid-cols-2 ${
                data.siteStudies.columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
              } gap-x-6 gap-y-10`}
            >
              {data.siteStudies.items.map((item, index) => (
                <figure key={item.src} className="group">
                  <div className="aspect-[3/2] bg-surface-container overflow-hidden">
                    <ResponsiveImage
                      src={item.src}
                      srcSet={item.srcSet}
                      sizes={
                        data.siteStudies.columns === 3
                          ? '(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw'
                          : '(min-width: 1024px) 50vw, 100vw'
                      }
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      className="w-full h-full object-cover editorial-image-hover"
                    />
                  </div>
                  {item.caption && (
                    <figcaption className="mt-4 border-t border-outline-variant pt-3 flex items-baseline gap-3 text-body-md text-on-surface-variant text-[13px] leading-[20px]">
                      <span className="font-serif text-bronze-deep shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item.caption}</span>
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Project Grid (Layouts 3-project pattern) */}
      {data.projectsGrid && (
        <section className="bg-surface pb-[88px] lg:pb-[160px] px-5 lg:px-[60px]">
          <div className="max-w-container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-x-6 gap-y-12">
            {data.projectsGrid.map((project) => (
              <article key={project.to} className="group">
                <Link to={project.to} className="block">
                  <div className="aspect-[3/2] bg-surface-container overflow-hidden">
                    <ResponsiveImage
                      src={project.image.src}
                      srcSet={project.image.srcSet}
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      className="w-full h-full object-cover editorial-image-hover"
                    />
                  </div>
                  <div className="mt-5 border-t border-outline-variant pt-4 space-y-2">
                    <Eyebrow>{project.eyebrow}</Eyebrow>
                    <div className="flex items-baseline justify-between gap-3">
                      <h2 className="text-headline-md text-on-surface">
                        <span className="editorial-underline">{project.title}</span>
                      </h2>
                      <ArrowForwardIcon className="w-4 h-4 shrink-0 text-on-surface editorial-arrow" />
                    </div>
                    <p className="text-body-md text-on-surface-variant">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* More from Premdeep (Single-project categories) */}
      {data.moreFromPremdeep && (
        <section className="bg-surface-container-low border-t border-outline-variant py-[88px] lg:py-[120px] px-5 lg:px-[60px]">
          <div className="max-w-container mx-auto">
            <Eyebrow className="mb-8">MORE FROM PREMDEEP</Eyebrow>
            <div className="divide-y divide-outline-variant border-t border-b border-outline-variant">
              {data.moreFromPremdeep.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="group flex items-center justify-between py-6 lg:py-8 min-h-[44px]"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-serif text-[20px] text-bronze-deep">
                      {link.number}
                    </span>
                    <span className="text-display-lg text-on-surface editorial-underline">
                      {link.label}
                    </span>
                  </div>
                  <ArrowForwardIcon className="w-6 h-6 text-on-surface editorial-arrow shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  )
}
