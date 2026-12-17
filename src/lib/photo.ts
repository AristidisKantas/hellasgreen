import type { ImageMetadata } from 'astro';
import { photos } from '../data/photos';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photos/*.{jpg,jpeg,png}',
  { eager: true },
);

export function getPhoto(id: string) {
  const def = photos[id];
  if (!def) throw new Error(`Unknown photo id "${id}" – add it to src/data/photos.ts`);
  let img: ImageMetadata | undefined;
  if (def.kind !== 'placeholder') {
    img = files[`/src/assets/photos/${def.file}`]?.default;
    if (!img) throw new Error(`Photo "${id}" points to missing file src/assets/photos/${def.file}`);
  }
  return { def, img };
}

export function getLogo(): ImageMetadata {
  const l = files['/src/assets/photos/logo.png']?.default;
  if (!l) throw new Error('logo.png missing');
  return l;
}
