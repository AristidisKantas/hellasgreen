import type { ImageMetadata } from 'astro';
import { photos, type PhotoDef } from '../data/photos';

const EXTS = ['jpg', 'jpeg', 'png', 'webp'];

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photos/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

/**
 * Photos that are not supplied yet are hidden on the site (owner's request, 2026-12-21).
 * Set to true to bring back the labelled "photo to be taken" boxes while planning shots.
 */
export const showPlaceholders = false;

/** True when the slot has a real photo (file override or registered file). */
export function hasPhoto(id: string): boolean {
  return !!getPhoto(id).img;
}

/** A file named exactly `<photo-id>.jpg|jpeg|png|webp` always wins over the registry entry. */
function findOverride(id: string): ImageMetadata | undefined {
  for (const ext of EXTS) {
    const hit = files[`/src/assets/photos/${id}.${ext}`];
    if (hit) return hit.default;
  }
  return undefined;
}

export function getPhoto(id: string): { def: PhotoDef; img?: ImageMetadata } {
  const override = findOverride(id);
  const registered = photos[id];

  if (!registered && !override) {
    throw new Error(`Unknown photo id "${id}" – add it to src/data/photos.ts`);
  }

  // Unregistered photo dropped in as e.g. gallery-8.jpg → generic caption
  const def: PhotoDef = registered ?? {
    kind: 'final',
    title: 'Φωτογραφία από έργο',
    alt: 'Φωτογραφία από έργο της Hellas Green',
    where: 'Έργα',
  };

  if (override) return { def: { ...def, kind: 'final' }, img: override };

  if (def.kind === 'placeholder') return { def };

  const img = def.file ? files[`/src/assets/photos/${def.file}`]?.default : undefined;
  if (!img) throw new Error(`Photo "${id}" points to missing file src/assets/photos/${def.file}`);
  return { def, img };
}

/** gallery-8, gallery-9 … that were dropped in without a registry entry. */
export function extraGalleryIds(): string[] {
  return Object.keys(files)
    .map((p) => p.match(/\/gallery-(\d+)\.[a-z]+$/i)?.[1])
    .filter((n): n is string => !!n)
    .map((n) => `gallery-${n}`)
    .filter((id) => !photos[id])
    .sort((a, b) => Number(a.split('-')[1]) - Number(b.split('-')[1]));
}

export function getLogo(): ImageMetadata {
  const l = files['/src/assets/photos/logo.png']?.default;
  if (!l) throw new Error('logo.png missing');
  return l;
}
