import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const siteConfigPath = path.join(rootDir, 'src', 'config', 'site.js')

const isLaunchCheck = process.argv.includes('--launch')
const source = fs.readFileSync(siteConfigPath, 'utf8')

const placeholderRegex = /(['"`])((?:\\.|(?!\1).)*\[[^\]]+\](?:\\.|(?!\1).)*)\1/g
const matches = []
let m
while ((m = placeholderRegex.exec(source)) !== null) {
  matches.push(m[2])
}

const emptyConfigFields = []
for (const key of ['directionsUrl', 'walkthroughVideoUrl']) {
  const re = new RegExp(`${key}:\\s*['"]{2}`)
  if (re.test(source)) {
    emptyConfigFields.push(key)
  }
}

const inertElements = [
  'Header / MobileMenu / StickyActionBar / ClosingCtaBand / Footer: Call (tel:) link -> aria-disabled="true" (phoneE164 placeholder)',
  'MobileMenu / StickyActionBar / ClosingCtaBand: WhatsApp / Book a Site Visit -> aria-disabled="true" (whatsappNumber placeholder)',
  'Footer: Email (mailto:) link -> aria-disabled="true" (email placeholder)',
  'Home Visit Our Office: Map card ([Bengaluru Office Map Embed]) & Directions link -> aria-disabled="true" (directionsUrl empty)',
  'Farm House Development: VideoPoster ("Watch walkthrough") -> aria-disabled="true" (walkthroughVideoUrl empty)',
]

console.log('=== PREMDEEP PROMOTERS — PLACEHOLDER & INERT ELEMENT REPORT ===')
console.log(`Source checked: ${path.relative(rootDir, siteConfigPath)}`)
console.log(`\nBracketed placeholders found (${matches.length}):`)
for (const item of matches) {
  console.log(`  - ${item}`)
}

console.log(`\nUnconfigured optional URLs (${emptyConfigFields.length}):`)
for (const field of emptyConfigFields) {
  console.log(`  - ${field}: "" (empty)`)
}

console.log('\nInert elements rendered while placeholders/empty URLs remain:')
for (const el of inertElements) {
  console.log(`  - ${el}`)
}

if (isLaunchCheck && (matches.length > 0 || emptyConfigFields.includes('directionsUrl'))) {
  console.error('\nFAIL: Launch check failed because placeholder values remain in src/config/site.js.')
  process.exit(1)
}

console.log('\nReport complete.')
