// Convert iPhone photos: every .heic/.HEIC under src/assets/ becomes a web-ready .jpg
// (max 2000 px, lowercase-dashed name), and the original is moved to ../originals/.
// Usage:  npm run heic
import convert from 'heic-convert';
import sharp from 'sharp';
import { readdirSync, readFileSync, statSync, mkdirSync, renameSync } from 'node:fs';
import { join, basename, extname } from 'node:path';

const ORIGINALS = '../originals';
const found = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) walk(p);
  else if (/\.heic$/i.test(f)) found.push(p);
});
walk('src/assets');
if (!found.length) { console.log('No HEIC files found in src/assets/.'); process.exit(0); }

mkdirSync(ORIGINALS, { recursive: true });
for (const p of found) {
  const name = basename(p, extname(p)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const out = join(p, '..', `${name}.jpg`);
  const jpg = Buffer.from(await convert({ buffer: readFileSync(p), format: 'JPEG', quality: 0.92 }));
  await sharp(jpg).rotate().resize(2000, 2000, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 85, mozjpeg: true }).toFile(out);
  renameSync(p, join(ORIGINALS, basename(p)));
  console.log(`✓ ${p}  →  ${out}   (original moved to ${ORIGINALS}/)`);
}
