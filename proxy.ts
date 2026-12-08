import { NextResponse, type NextRequest } from "next/server";
import { getArtefacts, getCollections, getExhibitions, getStories } from "@/lib/content";

/**
 * With Cache Components, a detail page streams its prerendered shell (and a
 * 200 status) before `notFound()` can run for an unknown slug. Checking the
 * slug here, before rendering starts, lets unknown URLs return a real 404.
 * The check is a Set lookup against the content index — no I/O.
 */
const known: Record<string, Set<string>> = {
  exhibitions: new Set(getExhibitions().map((e) => e.slug)),
  collections: new Set(getCollections().map((c) => c.slug)),
  artefacts: new Set(getArtefacts().map((a) => a.slug)),
  stories: new Set(getStories().map((s) => s.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (!slug || !known[section]) return;
  if (!known[section].has(decodeURIComponent(slug))) {
    // Rewrite to a path that matches no route, so Next.js renders the root
    // not-found UI with a 404 status from the very first byte.
    return NextResponse.rewrite(new URL("/_unknown-entry", request.url));
  }
}

export const config = {
  matcher: ["/exhibitions/:slug", "/collections/:slug", "/artefacts/:slug", "/stories/:slug"],
};
