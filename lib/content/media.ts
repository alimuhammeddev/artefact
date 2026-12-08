/** Helpers that build source URLs for imagery. */

/**
 * Unsplash editorial photography. This is the canonical (Open Graph) URL;
 * on the page, lib/image-loader.ts asks Unsplash's CDN for the exact width
 * each layout needs.
 */
export function unsplash(id: string) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;
}

/** Local file name for a Met image path. Must match scripts/fetch-object-images.mjs. */
export function objectImageName(metPath: string) {
  return metPath.replace("/original/", "-").replace(/\.jpe?g$/i, "").toLowerCase();
}

/**
 * Object photography from The Metropolitan Museum of Art Open Access
 * programme (CC0). `path` is the image's path on images.metmuseum.org, kept
 * as the record of where it came from. The originals are 1–15 MB, so they are
 * downloaded and resized once into public/images/objects
 * (`pnpm images:objects`) and served from there.
 */
export function met(path: string) {
  return `/images/objects/${objectImageName(path)}.jpg`;
}

export const MET_CREDIT = "The Metropolitan Museum of Art, Open Access (CC0)";
export const UNSPLASH_CREDIT = "Photograph via Unsplash";
