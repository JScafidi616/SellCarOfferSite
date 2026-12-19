import type { ImageMetadata } from "astro";

export type PhotoSource = string | ImageMetadata;

export interface CarPhoto {
  id: string;
  src: PhotoSource;
  thumbSrc?: PhotoSource;
  lightboxSrc?: PhotoSource;
  alt: string;
  tag: string;
  caption: string;
}
