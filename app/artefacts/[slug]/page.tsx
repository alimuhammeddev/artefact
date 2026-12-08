import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ObjectViewer } from "@/components/artefact/ObjectViewer";
import { ArtefactCard } from "@/components/cards/ArtefactCard";
import { StoryCard } from "@/components/cards/StoryCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DetailFallback } from "@/components/ui/DetailFallback";
import { ArrowLink } from "@/components/ui/Links";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getArtefact,
  getArtefacts,
  getCollection,
  getExhibitionsForArtefact,
  getRelatedArtefacts,
  getStoriesForArtefact,
} from "@/lib/content";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return getArtefacts().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/artefacts/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const artefact = getArtefact(slug);
  if (!artefact) return { title: "Object not found" };
  const title = artefact.maker ? `${artefact.title}, ${artefact.maker}` : artefact.title;
  return {
    title,
    description: `${artefact.summary} ${artefact.date}, ${artefact.origin}. ${artefact.material}.`,
    alternates: { canonical: `/artefacts/${slug}` },
    openGraph: {
      type: "article",
      title: `${artefact.title} — Artefact Collection`,
      description: artefact.summary,
      url: `/artefacts/${slug}`,
      images: [{ url: artefact.image.src, alt: artefact.image.alt }],
    },
  };
}

/**
 * The page shell is shared by every artefact URL, so the slug is read
 * inside a Suspense boundary. Each known slug is still prerendered in full
 * at build time via generateStaticParams.
 */
export default function ArtefactPage(props: PageProps<"/artefacts/[slug]">) {
  return (
    <Suspense fallback={<DetailFallback variant="plain" />}>
      <ArtefactDetail params={props.params} />
    </Suspense>
  );
}

async function ArtefactDetail({ params }: Pick<PageProps<"/artefacts/[slug]">, "params">) {
  const { slug } = await params;
  const artefact = getArtefact(slug);
  if (!artefact) notFound();

  const collection = getCollection(artefact.collection);
  const related = getRelatedArtefacts(artefact);
  const exhibitions = getExhibitionsForArtefact(slug);
  const stories = getStoriesForArtefact(slug);

  const record: { label: string; value?: string }[] = [
    { label: "Maker", value: artefact.maker },
    { label: "Date", value: artefact.date },
    { label: "Period", value: artefact.period },
    { label: "Culture", value: artefact.culture },
    { label: "Origin", value: artefact.origin },
    { label: "Object type", value: artefact.objectType },
    { label: "Material", value: artefact.material },
    { label: "Dimensions", value: artefact.dimensions },
    { label: "Catalogue no.", value: artefact.catalogueNumber },
    { label: "Location", value: artefact.location },
  ];

  return (
    <article className="pt-28 md:pt-32">
      <div className="container-x">
        <Breadcrumbs
          items={[
            { label: "Collections", href: "/collections" },
            ...(collection ? [{ label: collection.title, href: `/collections/${collection.slug}` }] : []),
            { label: artefact.title },
          ]}
        />
      </div>

      <div className="container-x mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-24">
            <ObjectViewer
              image={artefact.image}
              caption={`${artefact.title}. Photograph: ${artefact.source.credit}.`}
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="eyebrow text-umber">{artefact.catalogueNumber}</p>
          <h1 className="mt-5 text-headline">{artefact.title}</h1>
          <p className="mt-4 text-lg text-charcoal/65">
            {artefact.maker ? `${artefact.maker} · ` : ""}
            {artefact.date}
          </p>
          <p className="mt-8 font-serif text-2xl leading-snug text-charcoal/90">{artefact.summary}</p>

          <dl className="mt-10 border-t border-charcoal/15 text-[0.9375rem]">
            {record
              .filter((r) => r.value)
              .map((r) => (
                <div
                  key={r.label}
                  className="grid grid-cols-[8rem_1fr] gap-4 border-b border-charcoal/10 py-3.5 sm:grid-cols-[9.5rem_1fr]"
                >
                  <dt className="eyebrow pt-1 text-charcoal/50">{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
          </dl>

          <section aria-labelledby="description-title" className="mt-14">
            <h2 id="description-title" className="text-3xl">
              Description
            </h2>
            <div className="mt-5 space-y-5 leading-[1.8] text-charcoal/75">
              {artefact.description.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="significance-title" className="mt-12 border-l-2 border-umber/60 pl-6">
            <h2 id="significance-title" className="text-3xl">
              Historical significance
            </h2>
            <div className="mt-5 space-y-5 leading-[1.8] text-charcoal/75">
              {artefact.significance.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </section>

          {exhibitions.length > 0 && (
            <section aria-labelledby="seen-in" className="mt-12">
              <h2 id="seen-in" className="eyebrow font-sans text-charcoal/55">
                Featured in
              </h2>
              <ul className="mt-4 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {exhibitions.map((e) => (
                  <li key={e.slug}>
                    <Link
                      href={`/exhibitions/${e.slug}`}
                      className="group flex items-baseline justify-between gap-4 py-4"
                    >
                      <span className="font-serif text-xl">
                        <span className="link-draw">{e.title}</span>
                      </span>
                      <span className="shrink-0 text-xs text-charcoal/50">
                        {e.status === "past"
                          ? `Closed ${formatDate(e.endDate)}`
                          : e.status === "upcoming"
                            ? `Opens ${formatDate(e.startDate)}`
                            : `Until ${formatDate(e.endDate)}`}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-12 bg-parchment p-6 text-sm leading-relaxed text-charcoal/65">
            <p className="eyebrow mb-2 text-charcoal/50">Image &amp; record</p>
            <p>
              Object photography and core catalogue data: {artefact.source.credit}. Shown here as
              illustrative content for a fictional museum.
            </p>
            <a
              href={artefact.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-charcoal link-draw"
            >
              View source record <ArrowUpRight className="size-3.5" aria-hidden strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      {stories.length > 0 && (
        <section aria-labelledby="artefact-stories" className="container-x pt-28 md:pt-36">
          <SectionHeading eyebrow="Read" title={<span id="artefact-stories">Stories about this object</span>} />
          <ul className="mt-12 grid gap-14 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((s) => (
              <li key={s.slug}>
                <StoryCard story={s} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="related-objects" className="container-x py-28 md:py-36">
        <SectionHeading
          eyebrow="Related objects"
          title={<span id="related-objects">You may also like</span>}
          aside={
            collection && (
              <ArrowLink href={`/collections/${collection.slug}`}>More from {collection.title}</ArrowLink>
            )
          }
        />
        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:gap-x-8 lg:grid-cols-4">
          {related.map((a, i) => (
            <li key={a.slug}>
              <Reveal delay={i * 0.06}>
                <ArtefactCard artefact={a} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
