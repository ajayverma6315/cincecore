import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.avif',
  '.tif',
  '.tiff',
  '.bmp',
  '.webp',
]);
const MAX_DIMENSION = 1100;
const MAX_OUTPUT_BYTES = 3 * 1024 * 1024;
const QUALITY_LEVELS = [82, 72, 62, 52, 42, 32, 22];

function collectImageFiles(dir, extensions) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectImageFiles(fullPath, extensions));
    } else if (
      entry.isFile() &&
      extensions.has(path.extname(entry.name).toLowerCase())
    ) {
      results.push(fullPath);
    }
  }
  return results;
}

async function encodeWithinLimit(filePath, { animated = false, maxDimension = MAX_DIMENSION } = {}) {
  const input = sharp(filePath, { animated });
  const metadata = await input.metadata();
  if (!metadata.width || !metadata.height) {
    throw new Error(`Could not read image dimensions: ${filePath}`);
  }

  const scale = Math.min(1, maxDimension / Math.max(metadata.width, metadata.height));
  let width = Math.max(1, Math.round(metadata.width * scale));
  let height = Math.max(1, Math.round(metadata.height * scale));

  for (let resizeAttempt = 0; resizeAttempt < 14; resizeAttempt += 1) {
    for (const quality of QUALITY_LEVELS) {
      const buffer = await sharp(filePath, { animated })
        .rotate()
        .resize({
          width,
          height,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality, effort: 6 })
        .toBuffer();

      if (buffer.length <= MAX_OUTPUT_BYTES) return buffer;
    }

    width = Math.max(1, Math.floor(width * 0.8));
    height = Math.max(1, Math.floor(height * 0.8));
  }

  throw new Error(
    `Could not compress image under 3 MiB: ${filePath}`,
  );
}

let conversionLock = Promise.resolve();

async function runConvertImagesToWebp(rootDir) {
  const targetDirs = [
    path.join(rootDir, 'public', 'images'),
    path.join(rootDir, 'src', 'assets', 'images'),
  ];

  const converted = [];
  for (const dir of targetDirs) {
    const files = collectImageFiles(dir, IMAGE_EXTENSIONS);
    for (const filePath of files) {
      if (!fs.existsSync(filePath)) continue;
      const parsed = path.parse(filePath);
      const extension = parsed.ext.toLowerCase();
      const isWebp = extension === '.webp';
      const webpPath = path.join(parsed.dir, `${parsed.name}.webp`);
      const isFalseCeilingOriginal =
        isWebp &&
        filePath.includes(`${path.sep}false-ceiling-blog${path.sep}`) &&
        fs.statSync(filePath).size <= MAX_OUTPUT_BYTES;
      if (isFalseCeilingOriginal) continue;

      const isDiscoverHero =
        filePath.endsWith(path.join('bedroom-blog', 'hero-ivory-sage.webp')) ||
        filePath.endsWith(path.join('curtain-blog', 'hero-living-room-curtains.webp')) ||
        filePath.endsWith(path.join('mandir-blog', 'hero-floating-mandir.webp')) ||
        filePath.endsWith(path.join('mistakes-blog', 'indian-living-room-2027-warm-minimal-layout.webp'));
      const maxDimension = isDiscoverHero ? 1600 : MAX_DIMENSION;

      try {
        if (isWebp) {
          const stats = fs.statSync(filePath);
          const metadata = await sharp(filePath).metadata();
          const tooLarge = stats.size > MAX_OUTPUT_BYTES;
          const tooWide = Math.max(metadata.width ?? 0, metadata.height ?? 0) > maxDimension;
          if (!tooLarge && !tooWide) continue;
        }

        const buffer = await encodeWithinLimit(filePath, {
          animated: extension === '.gif',
          maxDimension,
        });
        fs.writeFileSync(webpPath, buffer);

        if (!isWebp && fs.existsSync(filePath)) {
          try {
            fs.unlinkSync(filePath);
          } catch (error) {
            if (error?.code !== 'ENOENT') throw error;
          }
        }
        converted.push({ from: filePath, to: webpPath, bytes: buffer.length });
      } catch (error) {
        if (error?.code === 'ENOENT' || /Input file is missing/i.test(String(error?.message))) {
          continue;
        }
        throw error;
      }
    }
  }

  return converted;
}

export function convertImagesToWebp(rootDir) {
  const next = conversionLock.then(
    () => runConvertImagesToWebp(rootDir),
    () => runConvertImagesToWebp(rootDir),
  );
  conversionLock = next.catch(() => {});
  return next;
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const results = await convertImagesToWebp(rootDir);
  if (results.length === 0) {
    console.log('All images in public/images and src/assets/images are WebP and under 3 MiB.');
  } else {
    for (const item of results) {
      console.log(
        `Converted: ${path.relative(rootDir, item.from)} -> ${path.relative(rootDir, item.to)} (${(item.bytes / 1024 / 1024).toFixed(2)} MiB)`,
      );
    }
  }
}
