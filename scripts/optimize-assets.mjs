import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ORIGINALS_DIR = path.resolve('originals');
const GENERATED_DIR = path.resolve('originals/generated');
const OUTPUT_DIR = path.resolve('public/assets');

const SCENE_ASSETS = [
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

const GENERATED_ASSETS = [
  'sv-01-oil-fluid',
  'sv-02-tire-wheel',
  'sv-07-electrical-battery',
  'sv-08-suspension-steering',
  'sv-09-restoration',
  'eq-01-tire-changer',
  'eq-02-air-compressor',
  'eq-03-welding-machine',
  'eq-04-bench-vise',
  'eq-07-air-hose',
  'eq-08-repair-tools',
  'eq-09-tire-rack',
  'eq-10-spare-parts-cabinet',
];

const EQUIPMENT_CROPS = [
  {
    source: 'Gemini_Generated_Image_9f6217ec48f8f348.png',
    slug: 'eq-05-tool-trolley',
    region: { left: 680, top: 840, width: 640, height: 480 },
  },
  {
    source: 'Gemini_Generated_Image_9f6217ec48f8f348.png',
    slug: 'eq-06-workbench',
    region: { left: 1460, top: 960, width: 840, height: 630 },
  },
  {
    source: 'Gemini_Generated_Image_9f6217ec48f8f348.png',
    slug: 'eq-11-storage-rack',
    region: { left: 460, top: 440, width: 640, height: 480 },
  },
  {
    source: 'Gemini_Generated_Image_eb8a9d2c58a8bcec.png',
    slug: 'eq-12-tool-cabinet',
    region: { left: 480, top: 760, width: 560, height: 420 },
  },
];

async function writeDerivatives(pipelineFactory, slug, widths) {
  for (const width of widths) {
    const avifOut = path.join(OUTPUT_DIR, `${slug}-${width}w.avif`);
    await pipelineFactory()
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 68, effort: 4 })
      .toFile(avifOut);

    const webpOut = path.join(OUTPUT_DIR, `${slug}-${width}w.webp`);
    await pipelineFactory()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(webpOut);
  }
}

async function run() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const onlyNew = process.argv.includes('--new-only');

  if (!onlyNew) {
    for (const item of SCENE_ASSETS) {
      const inputPath = path.join(ORIGINALS_DIR, item.source);
      console.log(`Optimizing scene ${item.slug}...`);
      await writeDerivatives(() => sharp(inputPath), item.slug, item.widths);
    }
  }

  for (const slug of GENERATED_ASSETS) {
    const inputPath = path.join(GENERATED_DIR, `${slug}.jpg`);
    const meta = await sharp(inputPath).metadata();
    console.log(`Optimizing generated ${slug} (${meta.width}x${meta.height})...`);
    await writeDerivatives(() => sharp(inputPath), slug, [640, 1024]);
  }

  for (const crop of EQUIPMENT_CROPS) {
    const inputPath = path.join(ORIGINALS_DIR, crop.source);
    console.log(`Extracting & optimizing crop ${crop.slug}...`);
    await writeDerivatives(
      () => sharp(inputPath).extract(crop.region),
      crop.slug,
      [640, 1024],
    );
  }

  console.log('All image derivatives generated.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
