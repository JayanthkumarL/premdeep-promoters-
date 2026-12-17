import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const pdpRoot = path.resolve(__dirname, '..')
const assetsRoot = path.resolve(pdpRoot, '..', 'Assets')
const outDir = path.join(pdpRoot, 'public', 'images')

fs.mkdirSync(outDir, { recursive: true })

const whatsappAssets = [
  ['Farm House/WhatsApp Image 2026-12-09 at 1.36.19 PM.jpeg', 'whatsapp-image-2026-12-09-at-1-36-19-pm-383135.jpg'],
  ['Farm House/WhatsApp Image 2026-12-09 at 1.36.28 PM (1).jpeg', 'whatsapp-image-2026-12-09-at-1-36-28-pm-7915a0.jpg'],
  ['Commercial building/WhatsApp Image 2026-12-09 at 1.43.41 PM.jpeg', 'whatsapp-image-2026-12-09-at-1-43-41-pm-65fcdb.jpg'],
  ['WhiteField Sathya sai baba layout/WhatsApp Image 2026-12-09 at 1.40.52 PM (3).jpeg', 'whatsapp-image-2026-12-09-at-1-40-52-pm-a28761.jpg'],
  ['Prashanthinikethana layout/WhatsApp Image 2026-12-09 at 2.49.49 PM.jpeg', 'whatsapp-image-2026-12-09-at-2-49-49-pm-e50439.jpg'],
  ['Farm House/WhatsApp Image 2026-12-09 at 1.36.36 PM (1).jpeg', 'whatsapp-image-2026-12-09-at-1-36-36-pm-a92c75.jpg'],
  ['Office/WhatsApp Image 2026-12-09 at 5.37.27 PM.jpeg', 'whatsapp-image-2026-12-09-at-5-37-27-pm-5b5d79.jpg'],
  ['Farm House/WhatsApp Image 2026-12-09 at 1.36.22 PM (1).jpeg', 'whatsapp-image-2026-12-09-at-1-36-22-pm-4cd1ce.jpg'],
  ['Farm House/WhatsApp Image 2026-12-09 at 1.36.22 PM.jpeg', 'whatsapp-image-2026-12-09-at-1-36-22-pm-383ecf.jpg'],
  ['Farm House/WhatsApp Image 2026-12-09 at 1.36.23 PM.jpeg', 'whatsapp-image-2026-12-09-at-1-36-23-pm-433d4e.jpg'],
  ['WhiteField Sathya sai baba layout/WhatsApp Image 2026-12-09 at 1.40.52 PM (2).jpeg', 'whatsapp-image-2026-12-09-at-1-40-52-pm-19aaa9.jpg'],
  ['WhiteField Sathya sai baba layout/WhatsApp Image 2026-12-09 at 1.40.52 PM.jpeg', 'whatsapp-image-2026-12-09-at-1-40-52-pm-0a9d1d.jpg'],
  ['WhiteField Sathya sai baba layout/WhatsApp Image 2026-12-09 at 1.40.53 PM.jpeg', 'whatsapp-image-2026-12-09-at-1-40-53-pm-44bea2.jpg'],
  ['WhiteField Sathya sai baba layout/WhatsApp Image 2026-12-09 at 1.40.53 PM (3).jpeg', 'whatsapp-image-2026-12-09-at-1-40-53-pm-f9e443.jpg'],
  ['WhiteField Sathya sai baba layout/WhatsApp Image 2026-12-09 at 1.40.53 PM (2).jpeg', 'whatsapp-image-2026-12-09-at-1-40-53-pm-72ccfe.jpg'],
  ['WhiteField Sathya sai baba layout/WhatsApp Image 2026-12-09 at 1.40.53 PM (1).jpeg', 'whatsapp-image-2026-12-09-at-1-40-53-pm-5a2fee.jpg'],
  ['Commercial building/WhatsApp Image 2026-12-09 at 4.52.51 PM.jpeg', 'whatsapp-image-2026-12-09-at-4-52-51-pm-9310fc.jpg'],
  ['Commercial building/WhatsApp Image 2026-12-09 at 4.52.14 PM (1).jpeg', 'whatsapp-image-2026-12-09-at-4-52-14-pm-7e21c1.jpg'],
  ['Commercial building/WhatsApp Image 2026-12-09 at 4.52.15 PM (1).jpeg', 'whatsapp-image-2026-12-09-at-4-52-15-pm-fc0bef.jpg'],
  ['Commercial building/WhatsApp Image 2026-12-09 at 4.52.14 PM.jpeg', 'whatsapp-image-2026-12-09-at-4-52-14-pm-f58318.jpg'],
  ['Commercial building/WhatsApp Image 2026-12-09 at 4.52.15 PM.jpeg', 'whatsapp-image-2026-12-09-at-4-52-15-pm-bb1007.jpg'],
  ['Commercial building/WhatsApp Image 2026-12-09 at 4.52.13 PM.jpeg', 'whatsapp-image-2026-12-09-at-4-52-13-pm-fea2a7.jpg'],
  ['Farm House/WhatsApp Image 2026-12-09 at 1.36.24 PM.jpeg', 'whatsapp-image-2026-12-09-at-1-36-24-pm-d63b4c.jpg'],
  ['Farm House/WhatsApp Image 2026-12-09 at 1.36.26 PM.jpeg', 'whatsapp-image-2026-12-09-at-1-36-26-pm-e48b3a.jpg'],
  ['Prashanthinikethana layout/WhatsApp Image 2026-12-09 at 2.49.49 PM (1).jpeg', 'whatsapp-image-2026-12-09-at-2-49-49-pm-2666c4.jpg'],
  ['Farm House/WhatsApp Image 2026-12-09 at 1.36.38 PM.jpeg', 'whatsapp-image-2026-12-09-at-1-36-38-pm.jpg'],
  ['Farm House/WhatsApp Image 2026-12-16 at 8.33.44 PM.jpeg', 'whatsapp-image-2026-12-16-at-8-33-44-pm.jpg'],
  ['Farm House/WhatsApp Image 2026-12-16 at 8.34.21 PM.jpeg', 'whatsapp-image-2026-12-16-at-8-34-21-pm.jpg'],
  ['Farm House/WhatsApp Image 2026-12-16 at 8.34.35 PM.jpeg', 'whatsapp-image-2026-12-16-at-8-34-35-pm.jpg'],
  ['Farm House/WhatsApp Image 2026-12-16 at 8.34.54 PM.jpeg', 'whatsapp-image-2026-12-16-at-8-34-54-pm.jpg'],
  ['Farm House/WhatsApp Image 2026-12-16 at 8.34.56 PM.jpeg', 'whatsapp-image-2026-12-16-at-8-34-56-pm.jpg'],
]

const narsapuraAssets = [
  ['Narsapura layout/DSC_2614.JPG.jpeg', 'narsapura_entrance'],
  ['Narsapura layout/DSC_2623.JPG.jpeg', 'narsapura_avenue'],
  ['Narsapura layout/DSC_2642.JPG.jpeg', 'narsapura_pavilion'],
  ['Narsapura layout/DSC_2692.JPG.jpeg', 'narsapura_aerial'],
  ['Narsapura layout/DSC_2645.JPG.jpeg', 'narsapura_street'],
  ['Narsapura layout/DSC_2685.JPG.jpeg', 'narsapura_watertank'],
]

async function run() {
  for (const [srcRel, destName] of whatsappAssets) {
    const src = path.join(assetsRoot, srcRel)
    const dest = path.join(outDir, destName)
    if (!fs.existsSync(src)) {
      throw new Error(`Missing source asset: ${src}`)
    }
    fs.copyFileSync(src, dest)
  }

  for (const [srcRel, baseName] of narsapuraAssets) {
    const src = path.join(assetsRoot, srcRel)
    if (!fs.existsSync(src)) {
      throw new Error(`Missing Narsapura asset: ${src}`)
    }
    await sharp(src).rotate().resize(1920).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(outDir, `${baseName}.jpg`))
    await sharp(src).rotate().resize(1280).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(outDir, `${baseName}-1280w.jpg`))
    await sharp(src).rotate().resize(800).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(outDir, `${baseName}-800w.jpg`))
  }

  console.log(`Prepared ${whatsappAssets.length} WhatsApp images and ${narsapuraAssets.length * 3} Narsapura responsive images in public/images/.`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
