import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const srcImagesDir = path.join(rootDir, 'public', 'images')
const outDir = path.join(srcImagesDir, 'hero')

fs.mkdirSync(outDir, { recursive: true })

async function emitVariants(pipeline, baseName, widths, quality = { avif: 52, webp: 76, jpeg: 80 }) {
  const results = []
  for (const w of widths) {
    const resized = pipeline.clone().resize({ width: w, withoutEnlargement: true })
    const avifPath = path.join(outDir, `${baseName}-${w}w.avif`)
    const webpPath = path.join(outDir, `${baseName}-${w}w.webp`)
    const jpgPath = path.join(outDir, `${baseName}-${w}w.jpg`)

    await resized.clone().avif({ quality: quality.avif }).toFile(avifPath)
    await resized.clone().webp({ quality: quality.webp }).toFile(webpPath)
    await resized.clone().jpeg({ quality: quality.jpeg, mozjpeg: true }).toFile(jpgPath)

    results.push({
      w,
      avif: fs.statSync(avifPath).size,
      webp: fs.statSync(webpPath).size,
      jpg: fs.statSync(jpgPath).size,
    })
  }
  return results
}

async function run() {
  const summary = []

  // Slide 1: Farm House Pavilion (1280x960 landscape) - LCP slide
  const fhSrc = path.join(srcImagesDir, 'whatsapp-image-2026-12-09-at-1-36-19-pm-383135.jpg')
  summary.push({
    slide: 'hero-farmhouse',
    variants: await emitVariants(sharp(fhSrc), 'hero-farmhouse', [480, 768, 1024, 1280]),
  })

  // Slide 2 (Mobile & Tablet art-directed): Sai Arcade upper glass facade (from 1066x1600)
  // Excludes HDFC Bank (y >= 780) and right-side tenant signs (x >= 760)
  const saSrc = path.join(srcImagesDir, 'whatsapp-image-2026-12-09-at-1-43-41-pm-65fcdb.jpg')
  const saMobileCrop = sharp(saSrc).extract({ left: 115, top: 0, width: 585, height: 780 })
  summary.push({
    slide: 'hero-sai-arcade-mobile (3:4)',
    variants: await emitVariants(saMobileCrop, 'hero-sai-arcade-mobile', [480, 585]),
  })

  const saTabletCrop = sharp(saSrc).extract({ left: 20, top: 80, width: 740, height: 555 })
  summary.push({
    slide: 'hero-sai-arcade-tablet (4:3)',
    variants: await emitVariants(saTabletCrop, 'hero-sai-arcade-tablet', [740]),
  })

  // Slide 2 (Desktop) / Slide 3 (Mobile & Tablet): Narsapura Avenue (1920x1282 landscape)
  const nrSrc = path.join(srcImagesDir, 'narsapura_avenue.jpg')
  summary.push({
    slide: 'hero-narsapura-avenue',
    variants: await emitVariants(sharp(nrSrc), 'hero-narsapura-avenue', [480, 768, 1280, 1920]),
  })

  // Slide 3 (Desktop): Narsapura Entrance (1920x1282 landscape)
  const nrEntSrc = path.join(srcImagesDir, 'narsapura_entrance.jpg')
  summary.push({
    slide: 'hero-narsapura-entrance',
    variants: await emitVariants(sharp(nrEntSrc), 'hero-narsapura-entrance', [1280, 1920]),
  })

  // Slide 4: Sathya Sai Baba Whitefield Avenue (960x1280 portrait -> 960x720 upper canopy on desktop, 960x1280 on mobile)
  const ssbSrc = path.join(srcImagesDir, 'whatsapp-image-2026-12-09-at-1-40-52-pm-a28761.jpg')
  summary.push({
    slide: 'hero-sathya-sai',
    variants: await emitVariants(sharp(ssbSrc), 'hero-sathya-sai', [480, 768, 960]),
  })

  for (const item of summary) {
    console.log(`\n${item.slide}:`)
    for (const v of item.variants) {
      console.log(
        `  ${v.w}w -> avif: ${(v.avif / 1024).toFixed(1)} KB | webp: ${(v.webp / 1024).toFixed(1)} KB | jpg: ${(v.jpg / 1024).toFixed(1)} KB`,
      )
    }
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
