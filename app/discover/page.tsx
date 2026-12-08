import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/Links";
import { ImageHero } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERIODS, REGIONS, getArtefacts, getArtefactsBySlugs } from "@/lib/content";
import { unsplash } from "@/lib/content/media";
import { cn, pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Discover",
  description:
    "Start exploring Artefact: a highlights route through the museum, a journey through five thousand years of history, and ways to explore the collection by place.",
  alternates: { canonical: "/discover" },
  openGraph: { title: "Discover — Artefact", url: "/discover" },
};

const route = [
  "sphinx-of-hatshepsut",
  "standing-male-worshiper",
  "pendant-mask-of-iyoba-idia",
  "isfahan-mihrab",
  "korin-irises-at-yatsuhashi",
  "le-gray-the-great-wave-sete",
  "wheat-field-with-cypresses",
];

const regionNotes: Record<string, string> = {
  Africa: "From the Nile Valley to the courts of Benin and the Ethiopian highlands.",
  Americas: "Maya ceramics, Veracruz sculpture and the photographers of the American West.",
  Asia: "Gold-leaf screens, blue-and-white porcelain and Southeast Asian trade wares.",
  Europe: "Archaic Greece, Paris in the age of Impressionism and the birth of photography.",
  "Middle East": "Sumerian temples, Akkadian seals and the calligraphy of Baghdad and Isfahan.",
};

const ways = [
  { href: "/exhibitions", label: "Exhibitions", note: "What's on now and coming soon" },
  { href: "/collections", label: "Collections", note: "Six collections, one searchable catalogue" },
  { href: "/stories", label: "Stories", note: "Essays, research and conversations" },
  { href: "/visit", label: "Plan Your Visit", note: "Hours, tickets, access and directions" },
];

export default function DiscoverPage() {
  const highlights = getArtefactsBySlugs(route);
  const all = getArtefacts();

  return (
    <>
      <ImageHero
        image={{
          src: unsplash("1584652868574-0669f4292976"),
          alt: "A whale skeleton suspended in a vast, arched natural history hall full of visitors",
          position: "50% 40%",
        }}
      >
        <p className="eyebrow text-ivory/70">Discover</p>
        <h1 className="mt-5 max-w-5xl text-display">
          Five thousand years. <em className="font-light">One</em> building.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">
          Not sure where to begin? Follow a route through our highlights, travel through time, or
          set off by place.
        </p>
      </ImageHero>

      {/* Highlights route */}
      <section aria-labelledby="route-title" className="container-x py-24 md:py-36">
        <SectionHeading
          index="01"
          eyebrow="Start here"
          title={<span id="route-title">Seven objects to see first</span>}
          intro="A ninety-minute route through the museum, from the Great Hall to the top-floor galleries. Each stop is marked on the gallery map at the Information Desk."
        />
        <ol className="relative mt-20">
          <span aria-hidden className="absolute bottom-0 left-[1.1rem] top-0 w-px bg-charcoal/15 md:left-1/2" />
          {highlights.map((a, i) => {
            const right = i % 2 === 1;
            return (
              <li key={a.slug} className="relative pb-16 last:pb-0 md:pb-24">
                <span
                  aria-hidden
                  className="absolute left-0 top-0 z-10 flex size-9 items-center justify-center rounded-full bg-charcoal text-xs tabular-nums text-ivory md:left-1/2 md:-translate-x-1/2"
                >
                  {pad(i + 1)}
                </span>
                <Reveal
                  className={cn(
                    "group relative grid gap-6 pl-14 md:w-1/2 md:grid-cols-[11rem_1fr] md:pl-0",
                    right ? "md:ml-auto md:pl-16" : "md:pr-16",
                  )}
                >
                  <div className="relative aspect-square bg-plate">
                    <Image
                      src={a.image.src}
                      alt={a.image.alt}
                      fill
                      sizes="11rem"
                      className="object-contain p-[10%] transition-transform duration-1000 ease-museum group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <p className="eyebrow text-umber">{a.location}</p>
                    <h3 className="mt-3 text-3xl leading-tight">
                      <Link href={`/artefacts/${a.slug}`} className="after:absolute after:inset-0">
                        <span className="link-draw">{a.title}</span>
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-charcoal/55">{a.date}</p>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-charcoal/70">{a.summary}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Journey through time */}
      <section aria-labelledby="time-title" className="bg-charcoal py-24 text-ivory md:py-36">
        <div className="container-x">
          <SectionHeading
            tone="light"
            index="02"
            eyebrow="A journey through time"
            title={<span id="time-title">From the first cities to the modern age</span>}
            intro="Travel through the collection era by era. Select any period to open it in the catalogue."
          />
          <ol className="mt-16 border-t border-ivory/15">
            {PERIODS.map((period) => {
              const items = all.filter((a) => a.period === period);
              if (!items.length) return null;
              return (
                <li key={period} className="border-b border-ivory/15">
                  <Reveal className="grid gap-8 py-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-4">
                      <h3 className="text-4xl md:text-5xl">{period}</h3>
                      <p className="mt-2 eyebrow text-ivory/50">
                        {items.length} {items.length === 1 ? "object" : "objects"}
                      </p>
                    </div>
                    <ul className="no-scrollbar flex gap-3 overflow-x-auto lg:col-span-6">
                      {items.slice(0, 5).map((a) => (
                        <li key={a.slug} className="shrink-0">
                          <Link
                            href={`/artefacts/${a.slug}`}
                            title={a.title}
                            className="group relative block size-24 overflow-hidden bg-[#2a2926] md:size-28"
                          >
                            <Image
                              src={a.image.src}
                              alt={a.title}
                              fill
                              sizes="7rem"
                              className="object-contain p-2 transition-transform duration-700 group-hover:scale-110"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="lg:col-span-2 lg:text-right">
                      <ArrowLink
                        href={`/collections?period=${encodeURIComponent(period)}#catalogue`}
                        className="text-ivory"
                      >
                        Explore
                      </ArrowLink>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Explore by place */}
      <section aria-labelledby="place-title" className="container-x py-24 md:py-36">
        <SectionHeading
          index="03"
          eyebrow="Explore by place"
          title={<span id="place-title">Where would you like to begin?</span>}
        />
        <ul className="mt-16 grid gap-px bg-charcoal/15 sm:grid-cols-2 lg:grid-cols-5">
          {REGIONS.map((region, i) => {
            const count = all.filter((a) => a.region === region).length;
            return (
              <li key={region} className="bg-ivory">
                <Reveal delay={i * 0.05} className="h-full">
                  <Link
                    href={`/collections?region=${encodeURIComponent(region)}#catalogue`}
                    className="group flex h-full min-h-64 flex-col justify-between p-7 transition-colors duration-500 hover:bg-charcoal hover:text-ivory"
                  >
                    <span className="eyebrow tabular-nums opacity-50">{count} objects</span>
                    <span>
                      <span className="block font-serif text-4xl">{region}</span>
                      <span className="mt-3 block text-sm leading-relaxed opacity-65">{regionNotes[region]}</span>
                      <ArrowRight
                        aria-hidden
                        strokeWidth={1.25}
                        className="mt-6 size-5 transition-transform duration-500 group-hover:translate-x-2"
                      />
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Ways to explore */}
      <section aria-labelledby="ways-title" className="border-t border-charcoal/10 py-24 md:py-32">
        <div className="container-x">
          <h2 id="ways-title" className="eyebrow font-sans text-charcoal/55">
            More ways to explore
          </h2>
          <ul className="mt-8 border-t border-charcoal/15">
            {ways.map((w) => (
              <li key={w.href} className="border-b border-charcoal/15">
                <Link
                  href={w.href}
                  className="group flex flex-col gap-2 py-8 md:flex-row md:items-center md:justify-between"
                >
                  <span className="font-serif text-5xl transition-transform duration-700 ease-museum group-hover:translate-x-3 md:text-7xl">
                    {w.label}
                  </span>
                  <span className="flex items-center gap-4 text-charcoal/60">
                    {w.note}
                    <ArrowRight aria-hidden strokeWidth={1.25} className="size-6 transition-transform duration-500 group-hover:translate-x-2" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
