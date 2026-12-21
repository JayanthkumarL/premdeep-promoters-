export const siteConfig = {
  brandName: 'PREMDEEP PROMOTERS',
  brandTitle: 'Premdeep Promoters',
  tagline: 'Quiet residential estates, commercial addresses, and layouts across Bengaluru.',
  locationLabel: 'Devarabisanahalli, Bengaluru, India',

  // Client contact placeholders (replace before launch; verified by npm run check:launch)
  phoneDisplay: '[+91 XXXXX XXXXX]',
  phoneE164: '[+91 XXXXX XXXXX]',
  whatsappNumber: '[+91 XXXXX XXXXX]',
  whatsappPrefill: 'Hello, I would like to book a site visit.',
  email: '[enquiries@premdeep.in]',
  address: 'No:56 Sai Arcade 4th Floor, Marathalli Outer Ring Road, Opp Intel, Beside ibis hotel, Devarabisanahalli, Bengaluru - 560103',
  hours: '[Mon–Sat, 10:00 AM – 6:30 PM]',
  mapEmbedLabel: 'Sai Arcade, Devarabisanahalli',
  mapEmbedUrl: 'https://www.google.com/maps?output=embed&q=12.9300277778%2C77.6841944444&z=14',
  directionsUrl: 'https://www.google.com/maps?q=12.9300277778,77.6841944444&z=17',
  walkthroughVideoUrl: '',

  // Client metric placeholders
  stats: [
    { value: '[XX]+', label: 'YEARS OF EXPERIENCE' },
    { value: '[XX]', label: 'PROJECTS DELIVERED' },
    { value: '[XX] acres', label: 'AREA DEVELOPED' },
    { value: '[XX]+', label: 'HAPPY FAMILIES' },
  ],

  projectAreas: {
    farmHouse: '5 acres',
    sathyaSaiBaba: '5 acres',
    prashanthinikethana: '3 acres',
    narsapura: '17 acres',
  },
}

const BRACKET_PATTERN = /\[[^\]]+\]/

export function isPlaceholder(value) {
  if (!value) return true
  const trimmed = String(value).trim()
  if (!trimmed) return true
  return BRACKET_PATTERN.test(trimmed)
}

export function getTelHref() {
  if (isPlaceholder(siteConfig.phoneE164)) return undefined
  const cleaned = siteConfig.phoneE164.replace(/[^\d+]/g, '')
  return cleaned ? `tel:${cleaned}` : undefined
}

export function getMailtoHref() {
  if (isPlaceholder(siteConfig.email)) return undefined
  return `mailto:${siteConfig.email.trim()}`
}

export function getWhatsAppHref(withPrefill = false) {
  if (isPlaceholder(siteConfig.whatsappNumber)) return undefined
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '')
  if (!digits) return undefined
  if (withPrefill) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(siteConfig.whatsappPrefill)}`
  }
  return `https://wa.me/${digits}`
}

export function getDirectionsHref() {
  if (isPlaceholder(siteConfig.directionsUrl)) return undefined
  return siteConfig.directionsUrl.trim()
}

export function getContactLine() {
  return `${siteConfig.phoneDisplay} · ${siteConfig.email}`
}
