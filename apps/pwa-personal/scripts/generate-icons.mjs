import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = join(here, '..', 'public');
const source = join(publicDir, 'brand', 'sofreh-symbol.svg');

for (const size of [192, 512]) {
  await sharp(source).resize(size, size).flatten({ background: '#fbf7ed' }).png().toFile(join(publicDir, 'icons', `icon-${size}.png`));
  const inner = await sharp(source)
    .resize(Math.round(size * 0.8), Math.round(size * 0.8))
    .flatten({ background: '#fbf7ed' })
    .png()
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#fbf7ed' } })
    .composite([{ input: inner, gravity: 'centre' }])
    .png()
    .toFile(join(publicDir, 'icons', `icon-maskable-${size}.png`));
}

await sharp(source).resize(180, 180).flatten({ background: '#fbf7ed' }).png().toFile(join(publicDir, 'apple-touch-icon.png'));
