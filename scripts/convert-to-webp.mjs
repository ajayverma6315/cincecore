import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg']);
const MAX_DIMENSION = 1100;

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

export async function convertImagesToWebp(rootDir, { quality = 78 } = {}) {
  const targetDirs = [
    path.join(rootDir, 'public', 'images'),
    path.join(rootDir, 'src', 'assets', 'images'),
  ];

  const converted = [];
  for (const dir of targetDirs) {
    const files = collectImageFiles(dir, IMAGE_EXTENSIONS);
    for (const filePath of files) {
      const parsed = path.parse(filePath);
      const webpPath = path.join(parsed.dir, `${parsed.name}.webp`);

      await sharp(filePath)
        .rotate()
        .resize({
          width: MAX_DIMENSION,
          height: MAX_DIMENSION,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality, effort: 6 })
        .toFile(webpPath);
      fs.unlinkSync(filePath);
      converted.push({ from: filePath, to: webpPath });
    }
  }

  return converted;
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const results = await convertImagesToWebp(rootDir);
  if (results.length === 0) {
    console.log('All images in public/images and src/assets/images are already WebP.');
  } else {
    for (const item of results) {
      console.log(`Converted: ${path.relative(rootDir, item.from)} -> ${path.relative(rootDir, item.to)}`);
    }
  }
}
