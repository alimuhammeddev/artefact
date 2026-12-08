import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtefactCard } from "@/components/cards/ArtefactCard";
import { CollectionTile } from "@/components/cards/CollectionTile";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DetailFallback } from "@/components/ui/DetailFallback";
import { ArrowLink, ButtonLink } from "@/components/ui/Links";
import { ImageHero } from "@/components/ui/PageHeader";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getArtefactsInCollection, getCollection, getCollections } from "@/lib/content";

export function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const collection = getCollection(slug);
  if (!collection) return { title: "Collection not found" };
  return {
    title: collection.title,
    description: collection.summary,
    alternates: { canonical: `/collections/${slug}` },
    openGraph: {
      title: `${collection.title} — Artefact`,
      description: collection.summary,
      url: `/collections/${slug}`,
      images: [{ url: collection.image.src, alt: collection.image.alt }],
    },
  };
}

/**
 * The page shell is shared by every collection URL, so the slug is read
 * inside a Suspense boundary. Each known slug is still prerendered in full
 * at build time via generateStaticParams.
 */
export default function CollectionPage(props: PageProps<"/collections/[slug]">) {
  return (
    <Suspense fallback={<DetailFallback variant="hero-medium" />}>
      <CollectionDetail params={props.params} />
    </Suspense>
  );
}

async function CollectionDetail({ params }: Pick<PageProps<"/collections/[slug]">, "params">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const objects = getArtefactsInCollection(slug);
  const [highlight, ...rest] = objects;
  const others = getCollections().filter((c) => c.slug !== slug);
  const regions = [...new Set(objects.map((o) => o.region))];
  const types = [...new Set(objects.map((o) => o.objectType))];

  return (
    <>
      <ImageHero image={collection.image} height="medium">
        <Breadcrumbs
          tone="light"
          items={[{ label: "Collections", href: "/collections" }, { label: collection.title }]}
        />
        <p className="mt-10 eyebrow text-ivory/65">{collection.kicker}</p>
        <h1 className="mt-4 text-display">{collection.title}</h1>
        <p className="mt-6 eyebrow text-ivory/60">
          {collection.span} · {objects.length} objects
        </p>
      </ImageHero>

      <section aria-label="About this collection" className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="font-serif text-[1.75rem] leading-[1.35] md:text-[2.1rem]">{collection.intro[0]}</p>
          {collection.intro.slice(1).map((p) => (
            <p key={p.slice(0, 32)} className="mt-8 max-w-2xl text-[1.0625rem] leading-[1.8] text-charcoal/70">
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
          <dl className="divide-y divide-charcoal/15 border-y border-charcoal/15">
            <div className="py-5">
              <dt className="eyebrow text-charcoal/50">Objects in this collection</dt>
              <dd className="mt-2 font-serif text-4xl">{objects.length}</dd>
            </div>
            <div className="py-5">
              <dt className="eyebrow text-charcoal/50">Span</dt>
              <dd className="mt-2">{collection.span}</dd>
            </div>
            <div className="py-5">
              <dt className="eyebrow text-charcoal/50">Regions</dt>
              <dd className="mt-2">{regions.join(", ")}</dd>
            </div>
            <div className="py-5">
              <dt className="eyebrow text-charcoal/50">Object types</dt>
              <dd className="mt-2">{types.join(", ")}</dd>
            </div>
          </dl>
          <ArrowLink href={`/collections?collection=${slug}#catalogue`} className="mt-8">
            Filter in the catalogue
          </ArrowLink>
        </Reveal>
      </section>

      {highlight && (
        <section aria-labelledby="highlight-title" className="bg-parchment">
          <div className="container-x grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
            <ImageReveal className="lg:col-span-6">
              <div className="relative aspect-4/5 bg-plate">
                <Image
                  src={highlight.image.src}
                  alt={highlight.image.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-contain p-[8%]"
                />
              </div>
            </ImageReveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <p className="eyebrow text-umber">Collection highlight</p>
              <h2 id="highlight-title" className="mt-5 text-title">
                {highlight.title}
              </h2>
              <p className="mt-3 text-charcoal/60">
                {highlight.maker ? `${highlight.maker} · ` : ""}
                {highlight.date}
              </p>
              <p className="mt-8 leading-[1.8] text-charcoal/75">{highlight.description[0]}</p>
              <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-charcoal/15 pt-6 text-sm">
                <div>
                  <dt className="eyebrow text-charcoal/45">Origin</dt>
                  <dd className="mt-1.5">{highlight.origin}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-charcoal/45">Material</dt>
                  <dd className="mt-1.5">{highlight.material}</dd>
                </div>
              </dl>
              <ButtonLink href={`/artefacts/${highlight.slug}`} className="mt-10">
                View artefact
              </ButtonLink>
            </Reveal>
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section aria-labelledby="objects-title" className="container-x py-24 md:py-32">
          <SectionHeading
            eyebrow="In the collection"
            title={<span id="objects-title">Objects</span>}
            intro="Select an object to open its full catalogue entry."
          />
          <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-8 xl:grid-cols-4">
            {rest.map((a, i) => (
              <li key={a.slug}>
                <Reveal delay={(i % 4) * 0.06}>
                  <ArtefactCard artefact={a} />
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="other-collections" className="border-t border-charcoal/10 py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Keep exploring"
            title={<span id="other-collections">Other collections</span>}
            aside={<ArrowLink href="/collections">All collections</ArrowLink>}
          />
        </div>
        <ul className="no-scrollbar rail-pad mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto">
          {others.map((c) => (
            <li key={c.slug} className="w-[80vw] shrink-0 snap-start sm:w-88">
              <CollectionTile
                collection={c}
                index={getCollections().indexOf(c)}
                count={getArtefactsInCollection(c.slug).length}
                sizes="22rem"
                size="card"
                headingLevel="h3"
              />
            </li>
          ))}
        </ul>
        <p className="container-x mt-6 text-sm text-charcoal/50">
          <Link href="/discover" className="link-draw">
            New to the collection? Start with Discover.
          </Link>
        </p>
      </section>
    </>
  );
}
