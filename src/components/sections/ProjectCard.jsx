import { Link } from 'react-router-dom'
import { ArrowForwardIcon } from '../icons/Icons'
import { ResponsiveImage } from '../ui/ResponsiveImage'

export function ProjectCard({
  number,
  category,
  title,
  descriptor,
  to,
  image,
  imageFrameClassName = 'aspect-[4/5] lg:aspect-auto lg:h-[560px]',
  colSpanClass = 'lg:col-span-6',
  sizes = '(min-width: 1024px) 50vw, 100vw',
}) {
  return (
    <article className={`${colSpanClass} group`}>
      <Link to={to} className="block">
        <div className={`overflow-hidden bg-surface-container ${imageFrameClassName}`}>
          <ResponsiveImage
            src={image.src}
            srcSet={image.srcSet}
            sizes={sizes}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className={`w-full h-full object-cover sepia-[0.06] contrast-[1.03] saturate-[0.96] editorial-image-hover ${
              image.imgClassName ?? ''
            }`}
          />
        </div>

        <div className="mt-5 border-t border-outline-variant pt-4">
          <div className="flex items-center gap-2 text-[12px] leading-[16px] tracking-[2.16px] uppercase text-bronze-deep">
            <span className="font-serif text-[14px] tracking-normal">{number}</span>
            <span aria-hidden="true">·</span>
            <span className="font-sans font-medium">{category}</span>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-baseline justify-between gap-x-4 gap-y-1 mt-2">
            <h3 className="text-headline-md text-on-surface">
              <span className="editorial-underline">{title}</span>
            </h3>
            <span className="inline-flex items-center gap-1.5 text-label-lg text-on-surface shrink-0 min-h-[44px]">
              <span>View project</span>
              <ArrowForwardIcon className="w-4 h-4 editorial-arrow" />
            </span>
          </div>

          <p className="text-body-md text-on-surface-variant truncate mt-1">
            {descriptor}
          </p>
        </div>
      </Link>
    </article>
  )
}
