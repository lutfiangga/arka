import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*.jpg', { eager: true });

export function image(name: string): ImageMetadata {
  const file = files[`../assets/images/${name}`];
  if (!file) throw new Error(`Missing image: ${name}`);
  return file.default;
}
