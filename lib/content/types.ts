/**
 * Content model for ARTEFACT.
 *
 * Every document type is a plain, serialisable object keyed by `slug`, and
 * relationships are expressed as slug references. This mirrors how a headless
 * CMS (Sanity, Contentful) would model the same content, so the local data
 * files in this folder can be swapped for API queries without touching the UI.
 */

export type ImageAsset = {
  src: string;
  alt: string;
  /** CSS object-position, used to art-direct crops. */
  position?: string;
  credit?: string;
};

export type ExhibitionStatus = "current" | "upcoming" | "past";

export type ExhibitionCategory =
  | "Archaeology"
  | "Fine Art"
  | "World Cultures"
  | "Design"
  | "Photography"
  | "Contemporary"
  | "Architecture"
  | "Works on Paper";

export type Exhibition = {
  slug: string;
  title: string;
  subtitle: string;
  category: ExhibitionCategory;
  status: ExhibitionStatus;
  /** ISO dates (YYYY-MM-DD). Status is stored editorially, as it would be in a CMS. */
  startDate: string;
  endDate: string;
  location: string;
  featured?: boolean;
  image: ImageAsset;
  excerpt: string;
  overview: string[];
  curatorial: {
    quote: string;
    curator: string;
    role: string;
    body: string[];
  };
  facts: { label: string; value: string }[];
  artefacts: string[];
  admission: string;
};

export type Period =
  | "Before 1000 BCE"
  | "1000 BCE – 500 CE"
  | "500 – 1400"
  | "1400 – 1800"
  | "1800 – 1900"
  | "1900 – Present";

export type Region = "Africa" | "Americas" | "Asia" | "Europe" | "Middle East";

export type ObjectType =
  | "Sculpture"
  | "Ceramics"
  | "Painting"
  | "Photograph"
  | "Manuscript"
  | "Metalwork"
  | "Works on Paper"
  | "Furniture"
  | "Architectural Element"
  | "Seal";

export type Collection = {
  slug: string;
  title: string;
  kicker: string;
  span: string;
  summary: string;
  intro: string[];
  image: ImageAsset;
};

export type Artefact = {
  slug: string;
  title: string;
  collection: string;
  maker?: string;
  date: string;
  period: Period;
  region: Region;
  origin: string;
  culture?: string;
  objectType: ObjectType;
  material: string;
  dimensions: string;
  catalogueNumber: string;
  location: string;
  image: ImageAsset;
  summary: string;
  description: string[];
  significance: string[];
  source: { credit: string; url: string };
};

export type StoryCategory = "Essay" | "Research" | "Interview" | "Conservation" | "Field Notes";

export type Author = {
  id: string;
  name: string;
  role: string;
  bio: string;
};

export type StoryBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "image"; image: ImageAsset; caption: string };

export type Story = {
  slug: string;
  title: string;
  category: StoryCategory;
  date: string;
  author: string;
  cover: ImageAsset;
  excerpt: string;
  standfirst: string;
  body: StoryBlock[];
  artefacts?: string[];
  exhibitions?: string[];
  featured?: boolean;
};
