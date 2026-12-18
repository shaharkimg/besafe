import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/img/*.webp', { eager: true });

/** Look up an image in src/assets/img by its file name without extension. */
export function img(name: string): ImageMetadata {
  const hit = files[`../assets/img/${name}.webp`];
  if (!hit) throw new Error(`Unknown image: ${name}`);
  return hit.default;
}
