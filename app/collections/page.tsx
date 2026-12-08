import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogueBrowser, CatalogueBrowserFromURL } from "@/components/browse/CatalogueBrowser";
import { CollectionTile } from "@/components/cards/CollectionTile";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  PERIODS,
  REGIONS,
  getArtefacts,
  getArtefactsInCollection,
  getCollections,
  getObjectTypes,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Browse Artefact's collections — ancient civilisations, African heritage, modern art, sculpture and design, historical photography and cultural objects. Search and filter the catalogue by period, origin and object type.",
  alternates: { canonical: "/collections" },
  openGraph: { title: "Collections — Artefact", url: "/collections" },
};

// Alternating 7/5 and 5/7 column spans give the grid an editorial rhythm.
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7", "md:col-span-7", "md:col-span-5"];

export default function CollectionsPage() {
  const collections = getCollections();
  const catalogue = {
    artefacts: getArtefacts().map(
      ({ slug, title, date, origin, image, catalogueNumber, maker, objectType, period, region, collection, culture, material }) => ({
        slug,
        title,
        date,
        origin,
        image,
        catalogueNumber,
        maker,
        objectType,
        period,
        region,
        collection,
        culture,
        material,
      }),
    ),
    collections: collections.map(({ slug, title }) => ({ slug, title })),
    periods: PERIODS,
    regions: REGIONS,
    types: getObjectTypes(),
  };

  return (
    <>
      <PageHeader
        eyebrow="The Collection"
        title={
          <>
            Five Thousand Years, <em className="font-light">Six</em> Collections
          </>
        }
        intro="From Sumerian worshippers to Van Gogh's cypresses, our collection traces how people across the world have given form to belief, power, beauty and memory."
        aside={
          <p className="text-sm leading-relaxed text-charcoal/60">
            Every object has a catalogue entry with its origin, materials, dimensions and history.
            Use the catalogue search below to explore by period, place or type.
          </p>
        }
      />

      <section aria-label="Collections" className="container-x">
        <ul className="grid gap-4 md:grid-cols-12 md:gap-5">
          {collections.map((c, i) => (
            <li key={c.slug} className={spans[i % spans.length]}>
              <Reveal delay={(i % 2) * 0.08}>
                <CollectionTile
                  collection={c}
                  index={i}
                  count={getArtefactsInCollection(c.slug).length}
                  sizes={spans[i].endsWith("7") ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="catalogue" aria-labelledby="catalogue-title" className="container-x py-24 md:py-36">
        <SectionHeading
          eyebrow="Search the catalogue"
          title={<span id="catalogue-title">Find an object</span>}
          intro="Filter the collection by historical period, region of origin and object type, or search by name, maker, place or material."
        />
        <div className="mt-14">
          <Suspense fallback={<CatalogueBrowser {...catalogue} />}>
            <CatalogueBrowserFromURL {...catalogue} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
