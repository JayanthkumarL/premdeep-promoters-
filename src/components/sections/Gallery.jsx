import { Eyebrow } from '../ui/Eyebrow'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import { PullQuote } from './PullQuote'

function GalleryFigure({ item, index, aspectClass, sizes, onOpenLightbox }) {
  return (
    <figure className="group">
      <button
        type="button"
        onClick={() => onOpenLightbox?.(index)}
        aria-label={`Open photo ${item.number}: ${item.caption}`}
        className={`block w-full text-left overflow-hidden bg-surface-container ${aspectClass}`}
      >
        <ResponsiveImage
          src={item.image.src}
          srcSet={item.image.srcSet}
          sizes={sizes}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          className="w-full h-full object-cover editorial-image-hover"
        />
      </button>
      <figcaption className="mt-3 border-t border-outline-variant pt-2.5 flex items-baseline gap-3 text-body-md text-on-surface-variant text-[13px] leading-[20px]">
        <span className="font-serif text-bronze-deep shrink-0">{item.number}</span>
        <span>{item.caption}</span>
      </figcaption>
    </figure>
  )
}

export function Gallery({ mode, items, pullQuote, onOpenLightbox }) {
  const isSingleImage = items.length === 1

  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-surface py-[88px] lg:py-[160px] px-5 lg:px-[60px]"
    >
      <div className="max-w-container mx-auto">
        <div className="border-b border-outline-variant pb-4 mb-10 flex items-baseline justify-between gap-4">
          <h2 id="gallery-heading" className="text-label-eyebrow text-bronze-deep">
            SITE PHOTOGRAPHY
          </h2>

          {!isSingleImage && (
            <button
              type="button"
              onClick={() => onOpenLightbox?.(0)}
              className="min-h-[44px] inline-flex items-center text-label-lg text-on-surface editorial-underline"
            >
              View all photos ({items.length})
            </button>
          )}
        </div>

        {/* 1. Standard 3-col 3:4 desktop / 2-col mobile (Sai Arcade) */}
        {mode === 'three-col-3-4' && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-12">
            {items.map((item, idx) => (
              <GalleryFigure
                key={item.id}
                item={item}
                index={idx}
                aspectClass="aspect-[3/4]"
                sizes="(min-width: 1024px) 33vw, 50vw"
                onOpenLightbox={onOpenLightbox}
              />
            ))}
          </div>
        )}

        {mode === 'single-centered' && items[0] && (
          <div className="mx-auto max-w-4xl">
            <GalleryFigure
              item={items[0]}
              index={0}
              aspectClass="aspect-[3/2]"
              sizes="(min-width: 1024px) 66vw, 100vw"
              onOpenLightbox={onOpenLightbox}
            />
          </div>
        )}

        {/* 2. Sathya Sai Baba Layout: Row 1 (3x 3:4), Row 2 (3+3+6 h-[480px]); Mobile: 01-04 2-col 3:4, 05 (3:4), 06 (4:3) */}
        {mode === 'sathya-sai-mixed' && (
          <>
            {/* Desktop */}
            <div className="hidden lg:block space-y-12">
              <div className="grid grid-cols-3 gap-6">
                {items.slice(0, 3).map((item, idx) => (
                  <GalleryFigure
                    key={item.id}
                    item={item}
                    index={idx}
                    aspectClass="aspect-[3/4]"
                    sizes="33vw"
                    onOpenLightbox={onOpenLightbox}
                  />
                ))}
              </div>
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-3">
                  <GalleryFigure
                    item={items[3]}
                    index={3}
                    aspectClass="h-[480px]"
                    sizes="25vw"
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                <div className="col-span-3">
                  <GalleryFigure
                    item={items[4]}
                    index={4}
                    aspectClass="h-[480px]"
                    sizes="25vw"
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                <div className="col-span-6">
                  <GalleryFigure
                    item={items[5]}
                    index={5}
                    aspectClass="h-[480px]"
                    sizes="50vw"
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
              </div>
            </div>

            {/* Mobile */}
            <div className="lg:hidden space-y-8">
              <div className="grid grid-cols-2 gap-4">
                {items.slice(0, 4).map((item, idx) => (
                  <GalleryFigure
                    key={item.id}
                    item={item}
                    index={idx}
                    aspectClass="aspect-[3/4]"
                    sizes="50vw"
                    onOpenLightbox={onOpenLightbox}
                  />
                ))}
              </div>
              {items[4] && (
                <GalleryFigure
                  item={items[4]}
                  index={4}
                  aspectClass="aspect-[3/4]"
                  sizes="100vw"
                  onOpenLightbox={onOpenLightbox}
                />
              )}
              {items[5] && (
                <GalleryFigure
                  item={items[5]}
                  index={5}
                  aspectClass="aspect-[4/3]"
                  sizes="100vw"
                  onOpenLightbox={onOpenLightbox}
                />
              )}
            </div>
          </>
        )}

        {/* 3. Farm House Development rhythm: 8-col (3:2) + 4-col (3:4); full-bleed 16:9 (max-h 640); 3-up (4:3) */}
        {mode === 'farm-house-rhythm' && (
          <div className="space-y-10 lg:space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8">
                <GalleryFigure
                  item={items[0]}
                  index={0}
                  aspectClass="aspect-[3/2]"
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  onOpenLightbox={onOpenLightbox}
                />
              </div>
              <div className="lg:col-span-4">
                <GalleryFigure
                  item={items[1]}
                  index={1}
                  aspectClass="aspect-[3/4]"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  onOpenLightbox={onOpenLightbox}
                />
              </div>
            </div>

            {items[2] && (
              <GalleryFigure
                item={items[2]}
                index={2}
                aspectClass="aspect-[16/9] max-h-[640px]"
                sizes="100vw"
                onOpenLightbox={onOpenLightbox}
              />
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {items.slice(3, 6).map((item, idx) => (
                <GalleryFigure
                  key={item.id}
                  item={item}
                  index={idx + 3}
                  aspectClass="aspect-[4/3]"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  onOpenLightbox={onOpenLightbox}
                />
              ))}
            </div>

            {items.length > 6 && (
              <div className="space-y-6 lg:space-y-8">
                <div className="border-t border-outline-variant pt-5">
                  <Eyebrow>THE GROUNDS</Eyebrow>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {items[6] && (
                    <div className="lg:col-span-8">
                      <GalleryFigure
                        item={items[6]}
                        index={6}
                        aspectClass="aspect-[3/2]"
                        sizes="(min-width: 1024px) 66vw, 100vw"
                        onOpenLightbox={onOpenLightbox}
                      />
                    </div>
                  )}
                  {items[7] && (
                    <div className="lg:col-span-4">
                      <GalleryFigure
                        item={items[7]}
                        index={7}
                        aspectClass="aspect-[3/4]"
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        onOpenLightbox={onOpenLightbox}
                      />
                    </div>
                  )}
                </div>

                {items.length > 8 && (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-6">
                    {items.slice(8).map((item, idx) => (
                      <GalleryFigure
                        key={item.id}
                        item={item}
                        index={idx + 8}
                        aspectClass="aspect-[3/4]"
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        onOpenLightbox={onOpenLightbox}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 4. Narsapura Layout: 2-up 3:2; full-bleed 16:9 (max-h 640); 2-up 3:2 */}
        {mode === 'narsapura-2-1-2' && (
          <div className="space-y-10 lg:space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {items.slice(0, 2).map((item, idx) => (
                <GalleryFigure
                  key={item.id}
                  item={item}
                  index={idx}
                  aspectClass="aspect-[3/2]"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  onOpenLightbox={onOpenLightbox}
                />
              ))}
            </div>

            {items[2] && (
              <GalleryFigure
                item={items[2]}
                index={2}
                aspectClass="aspect-[16/9] max-h-[640px]"
                sizes="100vw"
                onOpenLightbox={onOpenLightbox}
              />
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {items.slice(3, 5).map((item, idx) => (
                <GalleryFigure
                  key={item.id}
                  item={item}
                  index={idx + 3}
                  aspectClass="aspect-[3/2]"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  onOpenLightbox={onOpenLightbox}
                />
              ))}
            </div>
          </div>
        )}

        {/* 5. Prashanthinikethana Layout: single large image in offset composition beside pull quote */}
        {mode === 'single-offset-quote' && items[0] && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <GalleryFigure
                item={items[0]}
                index={0}
                aspectClass="aspect-[3/4]"
                sizes="(min-width: 1024px) 58vw, 100vw"
                onOpenLightbox={onOpenLightbox}
              />
            </div>
            {pullQuote && (
              <div className="lg:col-span-5">
                <Eyebrow className="mb-4">NEIGHBOURHOOD CHARACTER</Eyebrow>
                <PullQuote quote={pullQuote} />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
