/**
 * Query layer. Pages and components only talk to these functions, never to
 * the raw data arrays, so the data source can later be swapped for a CMS
 * client (e.g. GROQ queries or the Contentful Delivery API) in one place.
 */
import { artefacts } from "./artefacts";
import { collections } from "./collections";
import { exhibitions } from "./exhibitions";
import { authors, stories } from "./stories";
import type {
  Artefact,
  Collection,
  Exhibition,
  ExhibitionStatus,
  Period,
  Region,
  ObjectType,
  Story,
  StoryBlock,
} from "./types";

export type * from "./types";

/* ───────────── Exhibitions ───────────── */

const statusOrder: Record<ExhibitionStatus, number> = { current: 0, upcoming: 1, past: 2 };

export function getExhibitions(): Exhibition[] {
  return [...exhibitions].sort((a, b) => {
    if (statusOrder[a.status] !== statusOrder[b.status]) {
      return statusOrder[a.status] - statusOrder[b.status];
    }
    // Past shows: most recent first. Others: soonest first.
    return a.status === "past"
      ? b.endDate.localeCompare(a.endDate)
      : a.startDate.localeCompare(b.startDate);
  });
}

export function getExhibition(slug: string) {
  return exhibitions.find((e) => e.slug === slug);
}

export function getFeaturedExhibition() {
  return exhibitions.find((e) => e.featured) ?? exhibitions[0];
}

export function getHomepageExhibitions() {
  const slugs = ["beyond-the-ancient-world", "the-art-of-human-expression", "fragments-of-civilisation"];
  return slugs.map((s) => getExhibition(s)).filter((e): e is Exhibition => Boolean(e));
}

export function getRelatedExhibitions(exhibition: Exhibition, limit = 3) {
  const shared = (e: Exhibition) => e.artefacts.filter((a) => exhibition.artefacts.includes(a)).length;
  return exhibitions
    .filter((e) => e.slug !== exhibition.slug)
    .map((e) => ({
      e,
      score:
        (e.category === exhibition.category ? 3 : 0) +
        shared(e) * 2 +
        (e.status !== "past" ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ e }) => e);
}

export function getExhibitionsForArtefact(slug: string) {
  return getExhibitions().filter((e) => e.artefacts.includes(slug));
}

/* ───────────── Collections ───────────── */

export function getCollections(): Collection[] {
  return collections;
}

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

/* ───────────── Artefacts ───────────── */

export function getArtefacts(): Artefact[] {
  return artefacts;
}

export function getArtefact(slug: string) {
  return artefacts.find((a) => a.slug === slug);
}

export function getArtefactsBySlugs(slugs: string[]) {
  return slugs.map((s) => getArtefact(s)).filter((a): a is Artefact => Boolean(a));
}

export function getArtefactsInCollection(collectionSlug: string) {
  return artefacts.filter((a) => a.collection === collectionSlug);
}

export function getFeaturedArtefacts() {
  return getArtefactsBySlugs([
    "pendant-mask-of-iyoba-idia",
    "marble-kouros",
    "wheat-field-with-cypresses",
    "sphinx-of-amenhotep-iii",
    "isfahan-mihrab",
    "julia-margaret-cameron-julia-jackson",
    "mangaaka-power-figure",
  ]);
}

/** Related objects: same collection first, then shared period/region/type. */
export function getRelatedArtefacts(artefact: Artefact, limit = 4) {
  return artefacts
    .filter((a) => a.slug !== artefact.slug)
    .map((a) => ({
      a,
      score:
        (a.collection === artefact.collection ? 4 : 0) +
        (a.period === artefact.period ? 2 : 0) +
        (a.region === artefact.region ? 2 : 0) +
        (a.objectType === artefact.objectType ? 1 : 0),
    }))
    .sort((x, y) => y.score - x.score || x.a.title.localeCompare(y.a.title))
    .slice(0, limit)
    .map(({ a }) => a);
}

export const PERIODS: Period[] = [
  "Before 1000 BCE",
  "1000 BCE – 500 CE",
  "500 – 1400",
  "1400 – 1800",
  "1800 – 1900",
  "1900 – Present",
];

export const REGIONS: Region[] = ["Africa", "Americas", "Asia", "Europe", "Middle East"];

export function getObjectTypes(): ObjectType[] {
  return [...new Set(artefacts.map((a) => a.objectType))].sort();
}

/* ───────────── Stories ───────────── */

function blockWords(block: StoryBlock) {
  if (block.type === "image") return block.caption.split(/\s+/).length;
  return block.text.split(/\s+/).length;
}

/** Reading time is derived from the article body (≈ 200 wpm, rounded up). */
export function readingTime(story: Story) {
  const words =
    story.standfirst.split(/\s+/).length + story.body.reduce((n, b) => n + blockWords(b), 0);
  return Math.max(1, Math.ceil(words / 200));
}

export type StorySummary = Omit<Story, "body"> & { readingTime: number };

function summarise(story: Story): StorySummary {
  // Strip the body so client components only receive what they render.
  const { body: _body, ...rest } = story;
  void _body;
  return { ...rest, readingTime: readingTime(story) };
}

export function getStories(): StorySummary[] {
  return [...stories].sort((a, b) => b.date.localeCompare(a.date)).map(summarise);
}

export function getStory(slug: string) {
  const story = stories.find((s) => s.slug === slug);
  return story ? { ...story, readingTime: readingTime(story) } : undefined;
}

export function getFeaturedStory() {
  return getStories().find((s) => s.featured) ?? getStories()[0];
}

export function getAuthors() {
  return authors;
}

export function getAuthor(id: string) {
  return authors.find((a) => a.id === id);
}

export function getRelatedStories(story: Story, limit = 3) {
  return stories
    .filter((s) => s.slug !== story.slug)
    .map((s) => ({
      s,
      score:
        (s.category === story.category ? 2 : 0) +
        (s.artefacts ?? []).filter((a) => story.artefacts?.includes(a)).length * 2 +
        (s.exhibitions ?? []).filter((e) => story.exhibitions?.includes(e)).length * 3 +
        (s.author === story.author ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || b.s.date.localeCompare(a.s.date))
    .slice(0, limit)
    .map(({ s }) => summarise(s));
}

export function getStoriesForArtefact(slug: string) {
  return stories.filter((s) => s.artefacts?.includes(slug)).map(summarise);
}

export function getStoriesForExhibition(slug: string) {
  return stories.filter((s) => s.exhibitions?.includes(slug)).map(summarise);
}
