import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExhibitionsBrowser } from "@/components/browse/ExhibitionsBrowser";
import { StatusBadge } from "@/components/cards/ExhibitionCard";
import { ButtonLink } from "@/components/ui/Links";
import { PageHeader } from "@/components/ui/PageHeader";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { getExhibitions, getFeaturedExhibition } from "@/lib/content";
import { formatDateRange } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Exhibitions",
  description:
    "Current, upcoming and past exhibitions at Artefact — from ancient civilisations and African heritage to modern art and early photography.",
  alternates: { canonical: "/exhibitions" },
  openGraph: { title: "Exhibitions — Artefact", url: "/exhibitions" },
};

export default function ExhibitionsPage() {
  const exhibitions = getExhibitions();
  const featured = getFeaturedExhibition();

  return (
    <>
      <PageHeader
        eyebrow="Exhibitions"
        title={
          <>
            What&rsquo;s <em className="font-light">On</em>
          </>
        }
        intro="Exhibitions at Artefact bring objects from our collection into dialogue with loans from around the world — and with each other."
        aside={
          <p className="text-sm leading-relaxed text-charcoal/60">
            The permanent collection is always free. Special exhibitions are ticketed; Members and
            under 16s go free.
          </p>
        }
      />

      <section aria-labelledby="featured-exhibition" className="container-x">
        <article className="group relative grid overflow-hidden bg-charcoal text-ivory lg:grid-cols-12">
          <ImageReveal className="lg:col-span-7">
            <div className="relative aspect-4/3 h-full lg:aspect-auto lg:min-h-140">
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                fill
                preload
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1.8s] ease-museum group-hover:scale-[1.03]"
                style={{ objectPosition: featured.image.position }}
              />
            </div>
          </ImageReveal>
          <Reveal className="flex flex-col justify-between gap-10 p-8 md:p-12 lg:col-span-5">
            <div>
              <p className="eyebrow text-ivory/50">Featured exhibition</p>
              <StatusBadge status={featured.status} className="mt-6 text-ivory/80" />
              <h2 id="featured-exhibition" className="mt-6 text-title">
                <Link href={`/exhibitions/${featured.slug}`} className="link-draw">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 font-serif text-xl italic text-ivory/70">{featured.subtitle}</p>
              <p className="mt-6 leading-relaxed text-ivory/70">{featured.excerpt}</p>
            </div>
            <div>
              <dl className="grid grid-cols-2 gap-6 border-t border-ivory/15 pt-6 text-sm">
                <div>
                  <dt className="eyebrow text-ivory/45">Dates</dt>
                  <dd className="mt-2">{formatDateRange(featured.startDate, featured.endDate)}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-ivory/45">Admission</dt>
                  <dd className="mt-2">{featured.admission}</dd>
                </div>
              </dl>
              <ButtonLink href={`/exhibitions/${featured.slug}`} variant="light" className="mt-8">
                View exhibition
              </ButtonLink>
            </div>
          </Reveal>
        </article>
      </section>

      <section aria-label="Browse exhibitions" className="container-x py-24 md:py-32">
        <ExhibitionsBrowser exhibitions={exhibitions} />
      </section>
    </>
  );
}
