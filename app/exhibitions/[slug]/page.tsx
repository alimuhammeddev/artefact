import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArtefactCard } from "@/components/cards/ArtefactCard";
import { ExhibitionCard, StatusBadge } from "@/components/cards/ExhibitionCard";
import { StoryCard } from "@/components/cards/StoryCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DetailFallback } from "@/components/ui/DetailFallback";
import { ArrowLink, ButtonLink } from "@/components/ui/Links";
import { ImageHero } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getArtefactsBySlugs,
  getExhibition,
  getExhibitions,
  getRelatedExhibitions,
  getStoriesForExhibition,
} from "@/lib/content";
import { accessibility, openingHours } from "@/lib/content/site";
import { formatDate, formatDateRange } from "@/lib/utils";

export function generateStaticParams() {
  return getExhibitions().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata(props: PageProps<"/exhibitions/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const exhibition = getExhibition(slug);
  if (!exhibition) return { title: "Exhibition not found" };
  return {
    title: exhibition.title,
    description: exhibition.excerpt,
    alternates: { canonical: `/exhibitions/${slug}` },
    openGraph: {
      type: "article",
      title: `${exhibition.title} — Artefact`,
      description: exhibition.excerpt,
      url: `/exhibitions/${slug}`,
      images: [{ url: exhibition.image.src, alt: exhibition.image.alt }],
    },
  };
}

/**
 * The page shell is shared by every exhibition URL, so the slug is read
 * inside a Suspense boundary. Each known slug is still prerendered in full
 * at build time via generateStaticParams.
 */
export default function ExhibitionPage(props: PageProps<"/exhibitions/[slug]">) {
  return (
    <Suspense fallback={<DetailFallback variant="hero-tall" />}>
      <ExhibitionDetail params={props.params} />
    </Suspense>
  );
}

async function ExhibitionDetail({ params }: Pick<PageProps<"/exhibitions/[slug]">, "params">) {
  const { slug } = await params;
  const exhibition = getExhibition(slug);
  if (!exhibition) notFound();

  const works = getArtefactsBySlugs(exhibition.artefacts);
  const related = getRelatedExhibitions(exhibition);
  const stories = getStoriesForExhibition(exhibition.slug);
  const [lead, ...overview] = exhibition.overview;
  const isPast = exhibition.status === "past";

  return (
    <article>
      <ImageHero image={exhibition.image}>
        <Breadcrumbs
          tone="light"
          items={[{ label: "Exhibitions", href: "/exhibitions" }, { label: exhibition.title }]}
        />
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <StatusBadge status={exhibition.status} className="text-ivory/85" />
          <span className="eyebrow text-ivory/60">{exhibition.category}</span>
        </div>
        <h1 className="mt-6 max-w-5xl text-display">{exhibition.title}</h1>
        <p className="mt-6 max-w-2xl font-serif text-2xl italic text-ivory/80 md:text-3xl">
          {exhibition.subtitle}
        </p>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-ivory/20 pt-6 text-sm text-ivory/80">
          <span>{formatDateRange(exhibition.startDate, exhibition.endDate)}</span>
          <span>{exhibition.location}</span>
          <span>{exhibition.admission}</span>
        </div>
      </ImageHero>

      {/* Overview */}
      <section aria-labelledby="overview-title" className="container-x grid gap-16 py-24 md:py-32 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="overview-title" className="eyebrow font-sans text-charcoal/55">
              At a glance
            </h2>
            <dl className="mt-6 divide-y divide-charcoal/15 border-y border-charcoal/15 text-[0.9375rem]">
              <div className="grid grid-cols-[7rem_1fr] gap-4 py-4">
                <dt className="text-charcoal/50">Opens</dt>
                <dd>{formatDate(exhibition.startDate)}</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-4 py-4">
                <dt className="text-charcoal/50">Closes</dt>
                <dd>{formatDate(exhibition.endDate)}</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-4 py-4">
                <dt className="text-charcoal/50">Where</dt>
                <dd>{exhibition.location}</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-4 py-4">
                <dt className="text-charcoal/50">Admission</dt>
                <dd>{exhibition.admission}</dd>
              </div>
              {exhibition.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[7rem_1fr] gap-4 py-4">
                  <dt className="text-charcoal/50">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            {!isPast && (
              <ButtonLink href="/visit" className="mt-8 w-full sm:w-auto">
                Plan your visit
              </ButtonLink>
            )}
          </div>
        </aside>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="eyebrow mb-8 text-umber">Overview</p>
            <p className="font-serif text-[1.75rem] leading-[1.35] md:text-[2.1rem]">{lead}</p>
          </Reveal>
          <div className="mt-10 grid gap-6 text-[1.0625rem] leading-[1.8] text-charcoal/75 md:grid-cols-2 md:gap-10">
            {overview.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Curatorial introduction */}
      <section aria-labelledby="curator-title" className="bg-parchment py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <h2 id="curator-title" className="eyebrow font-sans text-charcoal/55">
              Curatorial introduction
            </h2>
            <blockquote className="mt-8">
              <p className="font-serif text-[2rem] font-light leading-[1.2] md:text-5xl md:leading-[1.15]">
                <span aria-hidden className="text-umber">“</span>
                {exhibition.curatorial.quote}
                <span aria-hidden className="text-umber">”</span>
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <span aria-hidden className="h-px w-10 bg-charcoal/30" />
                <cite className="not-italic">
                  <span className="block font-medium">{exhibition.curatorial.curator}</span>
                  <span className="text-sm text-charcoal/55">{exhibition.curatorial.role}</span>
                </cite>
              </footer>
            </blockquote>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 leading-[1.8] text-charcoal/75 lg:col-span-4 lg:pt-16">
            {exhibition.curatorial.body.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Featured works */}
      {works.length > 0 && (
        <section aria-labelledby="works-title" className="container-x py-24 md:py-32">
          <SectionHeading
            eyebrow="In the exhibition"
            title={<span id="works-title">Featured works</span>}
            intro={`${works.length} highlights from the galleries. Select any object to open its catalogue entry.`}
          />
          <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-8 xl:grid-cols-4">
            {works.map((a, i) => (
              <li key={a.slug}>
                <Reveal delay={(i % 4) * 0.06}>
                  <ArtefactCard artefact={a} />
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Visitor information */}
      <section aria-labelledby="visitor-title" className="bg-charcoal py-20 text-ivory md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="visitor-title" className="text-title">Visitor information</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-ivory/65">
              {isPast
                ? "This exhibition has closed. The objects featured here may be on view elsewhere in the museum — check each catalogue entry for its current location."
                : "Tickets can be bought on the day at the Information Desk, subject to availability. Members and under 16s go free."}
            </p>
          </div>
          <dl className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <dt className="eyebrow text-ivory/45">Opening hours</dt>
              <dd className="mt-4 space-y-1.5 text-[0.9375rem] text-ivory/85">
                {openingHours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.hours}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-ivory/45">Admission</dt>
              <dd className="mt-4 text-[0.9375rem] text-ivory/85">{exhibition.admission}</dd>
            </div>
            <div>
              <dt className="eyebrow text-ivory/45">Access</dt>
              <dd className="mt-4 text-[0.9375rem] text-ivory/85">{accessibility[0].text}</dd>
              <dd className="mt-5">
                <ArrowLink href="/visit" className="text-ivory">
                  Plan your visit
                </ArrowLink>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {stories.length > 0 && (
        <section aria-labelledby="exhibition-stories" className="container-x pt-24 md:pt-32">
          <SectionHeading eyebrow="Read" title={<span id="exhibition-stories">From the journal</span>} />
          <ul className="mt-14 grid gap-14 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((s) => (
              <li key={s.slug}>
                <StoryCard story={s} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="related-exhibitions" className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Continue exploring"
          title={<span id="related-exhibitions">Related exhibitions</span>}
          aside={<ArrowLink href="/exhibitions">All exhibitions</ArrowLink>}
        />
        <ul className="mt-14 grid gap-14 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((e) => (
            <li key={e.slug}>
              <ExhibitionCard exhibition={e} aspect="landscape" />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
