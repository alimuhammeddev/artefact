import { CollectionIndex } from "@/components/home/CollectionIndex";
import { CurrentExhibitions } from "@/components/home/CurrentExhibitions";
import { FeaturedArtefacts } from "@/components/home/FeaturedArtefacts";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { Newsletter } from "@/components/home/Newsletter";
import { StoriesSection } from "@/components/home/StoriesSection";
import { VisitSection } from "@/components/home/VisitSection";
import { ArrowLink } from "@/components/ui/Links";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getArtefactsInCollection,
  getCollections,
  getFeaturedArtefacts,
  getFeaturedExhibition,
  getHomepageExhibitions,
  getStories,
} from "@/lib/content";

export default function HomePage() {
  const featured = getFeaturedExhibition();
  const collections = getCollections().map((c) => ({
    ...c,
    count: getArtefactsInCollection(c.slug).length,
  }));
  const artefacts = getFeaturedArtefacts().map(
    ({ slug, title, date, origin, material, summary, image, catalogueNumber, culture, maker }) => ({
      slug,
      title,
      date,
      origin,
      material,
      summary,
      image,
      catalogueNumber,
      culture,
      maker,
    }),
  );

  return (
    <>
      <Hero featured={{ title: featured.title, slug: featured.slug }} />
      <Introduction />
      <CurrentExhibitions exhibitions={getHomepageExhibitions()} />

      <section aria-labelledby="collections-title" className="py-24 md:py-36">
        <div className="container-x">
          <SectionHeading
            index="03"
            eyebrow="Explore our collections"
            title={<span id="collections-title">Objects. Stories. Civilisations.</span>}
            intro="Six curated collections spanning five thousand years — each a doorway into a different way of seeing the world."
            aside={<ArrowLink href="/collections">Browse the catalogue</ArrowLink>}
          />
          <div className="mt-16 md:mt-24">
            <CollectionIndex collections={collections} />
          </div>
        </div>
      </section>

      <section aria-labelledby="artefacts-title" className="bg-charcoal py-24 text-ivory md:py-36">
        <div className="container-x">
          <SectionHeading
            tone="light"
            index="04"
            eyebrow="Featured artefacts"
            title={
              <span id="artefacts-title">
                Every object <em className="font-light">holds</em> a world.
              </span>
            }
            intro="A mask worn by a king. A sphinx made of light-blue glaze. A field painted in the last year of an artist's life. Begin with a single object."
          />
        </div>
        <div className="mt-16 md:mt-20">
          <FeaturedArtefacts artefacts={artefacts} />
        </div>
      </section>

      <StoriesSection stories={getStories().slice(0, 4)} />
      <VisitSection />
      <Newsletter />
    </>
  );
}
