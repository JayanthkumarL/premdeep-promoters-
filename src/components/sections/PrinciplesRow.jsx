import {
  CarePrincipleIcon,
  DocumentPrincipleIcon,
  PlanningPrincipleIcon,
} from '../icons/Icons'
import { Eyebrow } from '../ui/Eyebrow'

const iconMap = {
  document: DocumentPrincipleIcon,
  planning: PlanningPrincipleIcon,
  care: CarePrincipleIcon,
}

export function PrinciplesRow({ eyebrow, heading, items }) {
  return (
    <section
      aria-labelledby="principles-heading"
      className="bg-surface py-[88px] lg:py-[160px] px-5 lg:px-[60px]"
    >
      <div className="max-w-container mx-auto">
        <div className="border-b border-outline-variant pb-6 flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id="principles-heading" className="text-label-lg text-on-surface">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 mt-12">
          {items.map((item) => {
            const Icon = iconMap[item.iconKey]
            return (
              <div key={item.number} className="space-y-4">
                <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                  <span className="font-serif text-[20px] leading-[28px] text-bronze-deep">
                    {item.number}
                  </span>
                  {Icon && <Icon className="w-6 h-6 text-bronze-deep" />}
                </div>
                <h3 className="text-headline-md text-on-surface">{item.title}</h3>
                <p className="text-body-md text-on-surface-variant">{item.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
