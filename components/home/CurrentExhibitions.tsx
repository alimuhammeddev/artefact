import Image from "next/image";
import Link from "next/link";
import { ExhibitionCard, StatusBadge } from "@/components/cards/ExhibitionCard";
import { ArrowLink } from "@/components/ui/Links";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Exhibition } from "@/lib/content/types";
import { formatDateRange } from "@/lib/utils";

export function CurrentExhibitions({ exhibitions }: { exhibitions: Exhibition[] }) {
  const [lead, ...rest] = exhibitions;
  return (
    <section aria-labelledby="on-view-title" className="bg-parchment py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Exhibitions"
          title={<span id="on-view-title">Currently On View.</span>}
          intro="Three exhibitions, three journeys — from the first cities of the ancient world to the restless faces of modern art."
          aside={<ArrowLink href="/exhibitions">All exhibitions</ArrowLink>}
        />

        <article className="group relative mt-16 grid gap-8 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <ImageReveal className="lg:col-span-8">
            <div className="relative aspect-4/3 overflow-hidden bg-stone md:aspect-[16/10]">
              <Image
                src={lead.image.src}
                alt={lead.image.alt}
                fill
                sizes="(min-width: 1024px) 64vw, 100vw"
                className="object-cover transition-transform duration-[1.8s] ease-museum group-hover:scale-[1.04]"
                style={{ objectPosition: lead.image.position }}
              />
            </div>
          </ImageReveal>
          <Reveal delay={0.15} className="flex flex-col justify-end lg:col-span-4">
            <StatusBadge status={lead.status} className="text-charcoal/70" />
            <p className="mt-6 eyebrow text-charcoal/50">{lead.category}</p>
            <h3 className="mt-3 text-title">
              <Link href={`/exhibitions/${lead.slug}`} className="after:absolute after:inset-0">
                <span className="link-draw">{lead.title}</span>
              </Link>
            </h3>
            <p className="mt-3 font-serif text-xl italic text-charcoal/70">{lead.subtitle}</p>
            <p className="mt-6 leading-relaxed text-charcoal/65">{lead.excerpt}</p>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-charcoal/15 pt-6 text-sm">
              <div>
                <dt className="eyebrow text-charcoal/45">Dates</dt>
                <dd className="mt-2">{formatDateRange(lead.startDate, lead.endDate)}</dd>
              </div>
              <div>
                <dt className="eyebrow text-charcoal/45">Where</dt>
                <dd className="mt-2">{lead.location}</dd>
              </div>
            </dl>
            <span className="mt-8 inline-flex items-center gap-2 eyebrow">
              View exhibition
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Reveal>
        </article>

        <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12 md:gap-10">
          {rest.map((e, i) => (
            <Reveal
              key={e.slug}
              delay={i * 0.1}
              className={i === 0 ? "md:col-span-5" : "md:col-span-5 md:col-start-8 md:mt-40"}
            >
              <ExhibitionCard exhibition={e} sizes="(min-width: 768px) 40vw, 100vw" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
