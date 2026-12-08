"use client";

/**
 * Image loader for every next/image on the site (see `images.loaderFile` in
 * next.config.ts). Each image is served by whatever can size it fastest:
 *
 * - Unsplash photography → Unsplash's own image CDN, which resizes and picks
 *   WebP/AVIF per browser at the edge.
 * - Object photography in /images/objects → the pre-sized WebP files made
 *   by scripts/fetch-object-images.mjs, served as static assets.
 *
 * Nothing is resized on our server, so there is no first-view delay and no
 * upstream timeout.
 */

const OBJECT_WIDTHS = [640, 1080, 1600] as const;

type LoaderArgs = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    return url.toString();
  }

  const object = src.match(/^\/images\/objects\/([^/]+)\.jpg$/);
  if (object) {
    // Smallest prepared width that still covers the request, else the largest.
    const w = OBJECT_WIDTHS.find((ow) => ow >= width) ?? OBJECT_WIDTHS[OBJECT_WIDTHS.length - 1];
    return `/images/objects/${object[1]}-${w}.webp`;
  }

  // Anything else (e.g. an SVG in /public) is served as-is.
  return src;
}
