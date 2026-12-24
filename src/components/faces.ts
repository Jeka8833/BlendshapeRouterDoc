import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/faces/**/*.webp', { eager: true });

/** A picture of `src/assets/faces` by its name, for example `disabled/smile-you`. A wrong name stops the build. */
export function face(name: string): ImageMetadata {
	const file = files[`/src/assets/faces/${name}.webp`];
	if (!file) throw new Error(`There is no picture src/assets/faces/${name}.webp`);
	return file.default;
}
