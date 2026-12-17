// Drop photos named after their slot id into photos-inbox/, then:  npm run photos:import
//   ph-team.jpg  →  src/assets/photos/ph-team.jpg  (resized, EXIF-rotated)
// Names are matched against src/data/photos.ts; gallery-<n> is always accepted.
import { existsSync, mkdirSync, readdirSync, renameSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { photos } from '../src/data/photos.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const inbox = path.join(root, 'photos-inbox');
const out = path.join(root, 'src', 'assets', 'photos');
const done = path.join(inbox, 'imported');
mkdirSync(inbox, { recursive: true });
mkdirSync(done, { recursive: true });

const OK = /\.(jpe?g|png|webp)$/i;
const ids = Object.keys(photos);
const norm = (name) => name.replace(/\.[^.]+$/, '').toLowerCase().trim().replace(/[\s_]+/g, '-');

const entries = readdirSync(inbox, { withFileTypes: true }).filter((e) => e.isFile() && e.name !== '.gitkeep' && e.name !== 'README.md');
if (!entries.length) {
  console.log('photos-inbox/ is empty – nothing to import.');
  process.exit(0);
}

const imported = [];
const skipped = [];
for (const e of entries) {
  const stem = norm(e.name);
  if (/\.heic$/i.test(e.name)) {
    skipped.push(`${e.name}  (HEIC is not supported – export it as JPG first)`);
    continue;
  }
  if (!OK.test(e.name)) {
    skipped.push(`${e.name}  (not a jpg/jpeg/png/webp image)`);
    continue;
  }
  const known = ids.includes(stem) || /^gallery-\d+$/.test(stem);
  if (!known) {
    const near = ids.filter((id) => id.includes(stem) || stem.includes(id)).slice(0, 3);
    skipped.push(`${e.name}  (no photo slot called "${stem}"${near.length ? ` – did you mean ${near.join(', ')}?` : ''})`);
    continue;
  }
  const dest = path.join(out, `${stem}.jpg`);
  const replacing = existsSync(dest);
  await sharp(path.join(inbox, e.name))
    .rotate()
    .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(dest);
  renameSync(path.join(inbox, e.name), path.join(done, e.name));
  imported.push(`${e.name}  →  src/assets/photos/${stem}.jpg${replacing ? '  (replaced existing)' : ''}`);
}

console.log(`\nImported ${imported.length}:`);
imported.forEach((l) => console.log('  ✓ ' + l));
if (skipped.length) {
  console.log(`\nSkipped ${skipped.length} (left in photos-inbox/):`);
  skipped.forEach((l) => console.log('  ✗ ' + l));
  console.log('\nValid names: see the first column of the tables in PHOTOS.md');
}
if (imported.length) {
  execFileSync(process.execPath, [path.join(root, 'scripts', 'photos-list.mjs')], { stdio: 'inherit' });
  console.log('\nNext: git add -A && git commit -m "Add photos" && git push');
}
