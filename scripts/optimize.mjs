// Converts shots-src/*.png → src/assets/shots/*.webp (inlined into the bundle).
// Run after scripts/shoot.mjs regenerates captures.
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(root, '..', 'shots-src');
const outDir = path.join(root, '..', 'src', 'assets', 'shots');

const files = (await readdir(srcDir)).filter((f) => f.endsWith('.png'));

for (const file of files) {
  const src = path.join(srcDir, file);
  const out = path.join(outDir, file.replace(/\.png$/, '.webp'));
  await sharp(src).webp({ quality: 80 }).toFile(out);
  const [before, after] = await Promise.all([stat(src), stat(out)]);
  console.log(
    `${file} → ${file.replace('.png', '.webp')}  ` +
      `${(before.size / 1024).toFixed(0)} KB → ${(after.size / 1024).toFixed(0)} KB`,
  );
}
