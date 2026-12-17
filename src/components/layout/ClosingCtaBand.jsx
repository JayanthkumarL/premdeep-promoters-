import { getContactLine, getWhatsAppHref } from '../../config/site'
import { Button } from '../ui/Button'
import { Eyebrow } from '../ui/Eyebrow'

export function ClosingCtaBand() {
  const visitHref = getWhatsAppHref(true)
  const whatsappHref = getWhatsAppHref(false)

  return (
    <section
      id="contact"
      aria-labelledby="closing-cta-heading"
      className="scroll-mt-[64px] lg:scroll-mt-[80px] bg-surface-dark text-on-surface-dark py-[88px] lg:py-[160px] px-5 lg:px-[60px]"
    >
      <div className="max-w-container mx-auto">
        <Eyebrow onDark className="mb-4">
          PRIVATE WALKTHROUGHS
        </Eyebrow>
        <h2 id="closing-cta-heading" className="text-headline-lg text-on-surface-dark max-w-3xl">
          Walk the land. See what we build.
        </h2>
        <p className="text-body-lg text-on-surface-dark-muted mt-6 max-w-2xl">
          Speak directly with our Bengaluru team to arrange a quiet, unhurried site visit.
        </p>

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 mt-10">
          <Button
            variant="primary"
            size="cta"
            href={visitHref}
            external={Boolean(visitHref)}
          >
            Book a Site Visit
          </Button>
          <Button
            variant="secondary-dark"
            size="cta"
            href={whatsappHref}
            external={Boolean(whatsappHref)}
          >
            Chat on WhatsApp
          </Button>
        </div>

        <p className="text-body-md text-on-surface-dark-muted mt-8">
          {getContactLine()}
        </p>
      </div>
    </section>
  )
}
