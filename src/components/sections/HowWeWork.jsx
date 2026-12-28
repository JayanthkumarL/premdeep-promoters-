import { Eyebrow } from '../ui/Eyebrow'

export function HowWeWork({ eyebrow, heading, steps }) {
  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="bg-surface py-[88px] lg:py-[160px] px-5 lg:px-[60px]"
    >
      <div className="max-w-container mx-auto">
        <div className="border-b border-outline-variant pb-6 flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id="how-we-work-heading" className="text-label-lg text-on-surface">
            {heading}
          </h2>
        </div>

        <div
          role="region"
          aria-label="Project process steps"
          tabIndex={0}
          className="mt-12 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 xl:grid xl:grid-cols-4 xl:overflow-visible xl:pb-0"
        >
          {steps.map((step) => (
            <article
              key={step.number}
              className="w-[280px] shrink-0 snap-start rounded-lg border border-outline-variant bg-surface-container-low p-6 lg:p-7 xl:w-auto"
            >
              <p className="font-serif text-headline-lg text-bronze-deep">
                {step.number}
              </p>
              <h3 className="text-headline-sm text-on-surface mt-5">
                {step.title}
              </h3>
              <p className="text-body-md text-on-surface-variant mt-3">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
