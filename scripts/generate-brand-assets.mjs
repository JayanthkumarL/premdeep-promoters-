import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const publicDir = path.join(rootDir, 'public')
const logoSrc = path.join(publicDir, 'images', 'premdeep-logo.png')
const heroSrc = path.join(publicDir, 'images', 'whatsapp-image-2026-12-09-at-1-36-19-pm-383135.jpg')

// Sample the top-left corner pixel of premdeep-logo.png for exact background match
async function getLogoBgColor() {
  const { data } = await sharp(logoSrc)
    .extract({ left: 4, top: 4, width: 1, height: 1 })
    .raw()
    .toBuffer({ resolveWithObject: true })
  return { r: data[0], g: data[1], b: data[2], alpha: 1 }
}

async function createPaddedSquareIcon(size, paddingRatio, bg, outPath, flatten = false) {
  const innerSize = Math.round(size * (1 - paddingRatio * 2))
  const resizedLogo = await sharp(logoSrc)
    .resize({ width: innerSize, height: innerSize, fit: 'contain', background: bg })
    .toBuffer()

  let pipeline = sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: bg,
    },
  }).composite([{ input: resizedLogo, gravity: 'center' }])

  if (flatten) {
    pipeline = pipeline.flatten({ background: bg })
  }

  await pipeline.png({ compressionLevel: 9 }).toFile(outPath)
}

// Build a valid multi-size ICO file wrapping PNG images (16, 32, 48)
function buildIcoFromPngs(pngBuffers) {
  const count = pngBuffers.length
  const headerSize = 6
  const dirEntrySize = 16
  let offset = headerSize + dirEntrySize * count

  const header = Buffer.alloc(headerSize)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type = 1 (ICO)
  header.writeUInt16LE(count, 4)

  const dirs = []
  for (const { size, buf } of pngBuffers) {
    const entry = Buffer.alloc(dirEntrySize)
    entry.writeUInt8(size >= 256 ? 0 : size, 0)
    entry.writeUInt8(size >= 256 ? 0 : size, 1)
    entry.writeUInt8(0, 2) // palette
    entry.writeUInt8(0, 3) // reserved
    entry.writeUInt16LE(1, 4) // color planes
    entry.writeUInt16LE(32, 6) // bpp
    entry.writeUInt32LE(buf.length, 8)
    entry.writeUInt32LE(offset, 12)
    dirs.push(entry)
    offset += buf.length
  }

  return Buffer.concat([header, ...dirs, ...pngBuffers.map((p) => p.buf)])
}

async function createOgPreview() {
  const width = 1200
  const height = 630

  // Resize farmhouse hero to 1200x630 cover
  const bg = await sharp(heroSrc)
    .resize({ width, height, fit: 'cover', position: 'center' })
    .toBuffer()

  // Resize logo to 96px tall for top-left safe zone (120px from left, 90px from top -> >10% margin)
  const logoBadge = await sharp(logoSrc).resize({ height: 88 }).png().toBuffer()

  // SVG overlay: dark forest-charcoal scrim + editorial typography inside >=10% safe margins (x >= 120, y >= 63..567)
  const overlaySvg = Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0F2A22" stop-opacity="0.62"/>
          <stop offset="55%" stop-color="#0F2A22" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#0F2A22" stop-opacity="0.92"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#scrim)"/>
      <rect x="120" y="194" width="64" height="1.5" fill="#B08A4A"/>
      <text x="120" y="242" fill="#B08A4A" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="500" letter-spacing="3.2">PREMDEEP PROMOTERS · BENGALURU</text>
      <text x="120" y="346" fill="#F6F2E9" font-family="Georgia, serif" font-size="76" font-weight="400">Spaces built to last.</text>
      <text x="120" y="408" fill="#B7CBC4" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="400">Farm Houses · Commercial Buildings · Plotted Layouts</text>
    </svg>
  `)

  const outPath = path.join(publicDir, 'og-preview.jpg')
  await sharp(bg)
    .composite([
      { input: overlaySvg, top: 0, left: 0 },
      { input: logoBadge, top: 76, left: 120 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(outPath)

  const stat = fs.statSync(outPath)
  console.log(`og-preview.jpg: ${(stat.size / 1024).toFixed(1)} KB`)
}

async function run() {
  const brandRedBg = await getLogoBgColor()
  const whiteBg = { r: 255, g: 255, b: 255, alpha: 1 }

  await createPaddedSquareIcon(48, 0.11, brandRedBg, path.join(publicDir, 'favicon-48x48.png'), true)
  await createPaddedSquareIcon(192, 0.11, brandRedBg, path.join(publicDir, 'icon-192.png'), true)
  await createPaddedSquareIcon(512, 0.11, brandRedBg, path.join(publicDir, 'icon-512.png'), true)
  await createPaddedSquareIcon(512, 0.20, brandRedBg, path.join(publicDir, 'icon-512-maskable.png'), true)
  await createPaddedSquareIcon(180, 0.11, brandRedBg, path.join(publicDir, 'apple-touch-icon.png'), true)
  await createPaddedSquareIcon(512, 0.12, whiteBg, path.join(publicDir, 'logo-square.png'), true)

  // Multi-size favicon.ico (16, 32, 48)
  const icoSizes = [16, 32, 48]
  const pngBuffers = []
  for (const s of icoSizes) {
    const tmpBuf = await sharp(path.join(publicDir, 'icon-192.png'))
      .resize(s, s)
      .png()
      .toBuffer()
    pngBuffers.push({ size: s, buf: tmpBuf })
  }
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), buildIcoFromPngs(pngBuffers))
  console.log('Generated favicon.ico (16, 32, 48), PNG icons, apple-touch-icon.png, logo-square.png')

  await createOgPreview()
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
