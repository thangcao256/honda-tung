import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ORIGINALS_DIR = path.resolve('originals');
const OUTPUT_DIR = path.resolve('public/assets');

const ASSETS = [
  {
    source: 'Gemini_Generated_Image_eb8a9d2c58a8bcec.png',
    slug: 'hero-workshop',
    widths: [640, 1024, 1600, 2400],
  },
  {
    source: 'Gemini_Generated_Image_9f6217ec48f8f348 (1).png',
    slug: 'workshop-service-bay',
    widths: [640, 1024, 1600, 2304],
  },
  {
    source: 'Gemini_Generated_Image_9f6217ec48f8f348.png',
    slug: 'workshop-parts-bench',
    widths: [640, 1024, 1600, 2304],
  },
];

async function run() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  for (const item of ASSETS) {
    const inputPath = path.join(ORIGINALS_DIR, item.source);
    const meta = await sharp(inputPath).metadata();
    console.log(`Source ${item.source}: ${meta.width}x${meta.height} (${meta.format})`);

    for (const width of item.widths) {
      const targetWidth = Math.min(width, meta.width ?? width);

      const avifOut = path.join(OUTPUT_DIR, `${item.slug}-${width}w.avif`);
      await sharp(inputPath)
        .resize({ width: targetWidth, withoutEnlargement: true })
        .avif({ quality: 68, effort: 5 })
        .toFile(avifOut);

      const webpOut = path.join(OUTPUT_DIR, `${item.slug}-${width}w.webp`);
      await sharp(inputPath)
        .resize({ width: targetWidth, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(webpOut);

      const [avifStat, webpStat] = await Promise.all([
        fs.stat(avifOut),
        fs.stat(webpOut),
      ]);
      console.log(
        `  -> ${item.slug}-${width}w: AVIF ${(avifStat.size / 1024).toFixed(1)} KB | WebP ${(webpStat.size / 1024).toFixed(1)} KB`,
      );
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
