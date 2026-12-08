import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Links";
import { ImageHero } from "@/components/ui/PageHeader";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { met, unsplash } from "@/lib/content/media";
import { leadership } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Artefact's history, mission and philosophy — and the people and programmes that preserve, research and share human heritage.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Artefact", url: "/about" },
};

const timeline = [
  {
    year: "1928",
    title: "A cabinet becomes a museum",
    text: "Founded around a private study collection of antiquities and ethnographic objects, Artefact opens to the public in three rooms with a mission of free education.",
  },
  {
    year: "1964",
    title: "The Great Hall",
    text: "A new top-lit hall allows monumental sculpture to be shown for the first time, and the photography collection is established.",
  },
  {
    year: "1999",
    title: "Provenance research begins",
    text: "Artefact becomes one of the first museums of its size to fund dedicated research into how every object in its care was acquired.",
  },
  {
    year: "2019",
    title: "A building for the century",
    text: "A new wing with conservation studios, open stores and a learning centre opens — designed to make the museum's hidden work visible.",
  },
  {
    year: "2026",
    title: "The open catalogue",
    text: "The full collection is published online, with every catalogue entry free to read, cite and share.",
  },
];

const principles = [
  {
    title: "Objects are voices",
    text: "Every object was made by someone, for someone, for a reason. We interpret the collection through those human stories, not just through dates and styles.",
  },
  {
    title: "Heritage is shared",
    text: "We work with source communities, artists and scholars from around the world, and we invite their perspectives into our galleries and catalogue.",
  },
  {
    title: "Care is a long conversation",
    text: "Preservation is not about freezing the past. It means sustaining objects, knowledge and relationships for the generations who will ask new questions.",
  },
];

const initiatives = [
  {
    title: "Provenance & restitution",
    text: "Our provenance team publishes the acquisition history of every object and works with communities and governments on loans, shared custodianship and returns.",
  },
  {
    title: "Conservation studios",
    text: "Five specialist studios — stone, metals, paper, textiles and photographs — care for the collection, with a public viewing window into the paper studio.",
  },
  {
    title: "Open catalogue",
    text: "Catalogue entries, images and research are free online. We prioritise open-access imagery so that the collection can be studied and reused worldwide.",
  },
  {
    title: "Community fellowships",
    text: "Each year, six fellows from heritage organisations across Africa, Asia and the Americas join Artefact to research objects connected to their communities.",
  },
];

export default function AboutPage() {
  return (
    <>
      <ImageHero
        image={{
          src: unsplash("1486718448742-163732cd1544"),
          alt: "Sweeping terracotta-coloured architecture curving up into a bright blue sky",
          position: "50% 40%",
        }}
      >
        <p className="eyebrow text-ivory/70">About Artefact</p>
        <h1 className="mt-5 max-w-5xl text-display">
          A museum for the <em className="font-light">whole</em> human story.
        </h1>
      </ImageHero>

      <section aria-labelledby="mission-title" className="container-x grid gap-14 py-24 md:py-36 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow text-umber">Mission &amp; vision</p>
          <h2 id="mission-title" className="mt-6 text-headline">
            To preserve, interpret and celebrate human heritage — and to share it freely.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-8 lg:col-span-4 lg:col-start-9 lg:pt-14">
          <div>
            <h3 className="eyebrow font-sans text-charcoal/55">Our mission</h3>
            <p className="mt-3 leading-[1.8] text-charcoal/75">
              Artefact cares for a collection of more than 40,000 objects spanning five thousand
              years. We research them rigorously, display them thoughtfully, and open them to
              everyone — in our galleries and online.
            </p>
          </div>
          <div>
            <h3 className="eyebrow font-sans text-charcoal/55">Our vision</h3>
            <p className="mt-3 leading-[1.8] text-charcoal/75">
              A world in which people understand themselves through the long, connected story of
              human creativity — and in which every community can see its history told with
              accuracy and respect.
            </p>
          </div>
        </Reveal>
      </section>

      <ParallaxImage
        image={{
          src: unsplash("1518998053901-5348d3961a04"),
          alt: "A bright, empty contemporary gallery with framed works on white walls and a glossy floor",
          position: "50% 60%",
        }}
        sizes="100vw"
        className="h-[60svh] min-h-95 bg-stone"
      />

      <section aria-labelledby="history-title" className="container-x py-24 md:py-36">
        <SectionHeading
          eyebrow="Institutional history"
          title={<span id="history-title">Nearly a century of looking closely</span>}
          intro="From a scholar's cabinet to an open catalogue, Artefact has grown by asking how museums can serve more people, more honestly."
        />
        <ol className="mt-16 border-t border-charcoal/15">
          {timeline.map((t, i) => (
            <li key={t.year} className="border-b border-charcoal/15">
              <Reveal delay={i * 0.04} className="grid gap-4 py-10 md:grid-cols-12 md:gap-10">
                <p className="font-serif text-6xl font-light text-umber md:col-span-3 md:text-7xl">{t.year}</p>
                <h3 className="text-3xl md:col-span-4 md:pt-3">{t.title}</h3>
                <p className="leading-[1.8] text-charcoal/70 md:col-span-5 md:pt-4">{t.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="philosophy-title" className="bg-charcoal py-24 text-ivory md:py-36">
        <div className="container-x">
          <SectionHeading
            tone="light"
            eyebrow="Our philosophy"
            title={<span id="philosophy-title">Three convictions guide everything we do.</span>}
          />
          <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
            {principles.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.08} className="border-t border-ivory/20 pt-8">
                  <span className="font-serif text-5xl font-light text-ivory/30">0{i + 1}</span>
                  <h3 className="mt-6 text-3xl">{p.title}</h3>
                  <p className="mt-4 leading-relaxed text-ivory/65">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="preservation-title" className="container-x grid gap-14 py-24 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="mb-6 flex items-center gap-4 eyebrow text-charcoal/55">
                <span aria-hidden className="h-px w-10 bg-charcoal/15" />
                Cultural preservation
              </p>
              <h2 id="preservation-title" className="text-headline">
                The work behind the galleries
              </h2>
            </Reveal>
            <ImageReveal className="mt-12">
              <div className="relative aspect-4/5 bg-plate">
                <Image
                  src={met("ao/original/DP109439.jpg")}
                  alt="Pages of an illuminated Ethiopian Gospel book painted in red, ochre and green"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-contain p-[8%]"
                />
              </div>
              <p className="mt-3 text-xs text-charcoal/50">
                Book of the Gospels, Ethiopia, late 14th – early 15th century. Paper and parchment
                works are cared for in our dedicated paper studio.
              </p>
            </ImageReveal>
          </div>
        </div>
        <ul className="lg:col-span-6 lg:col-start-7">
          {initiatives.map((item, i) => (
            <li key={item.title} className="border-b border-charcoal/15 py-10 first:pt-0 lg:first:pt-4">
              <Reveal delay={i * 0.05}>
                <p className="eyebrow tabular-nums text-charcoal/40">0{i + 1}</p>
                <h3 className="mt-3 text-4xl">{item.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-charcoal/70">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="team-title" className="bg-parchment py-24 md:py-36">
        <div className="container-x">
          <SectionHeading
            eyebrow="Leadership"
            title={<span id="team-title">The people who care for the collection</span>}
            intro="Artefact is a team of more than 180 curators, conservators, researchers, educators and visitor hosts."
          />
          <ul className="mt-16 grid border-t border-charcoal/15 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((p, i) => (
              <li
                key={p.name}
                className="border-b border-charcoal/15 py-8 sm:odd:pr-8 lg:px-8 lg:nth-[3n+1]:pl-0 lg:nth-[3n]:pr-0"
              >
                <Reveal delay={(i % 3) * 0.06}>
                  <span
                    aria-hidden
                    className="flex size-14 items-center justify-center rounded-full border border-charcoal/20 font-serif text-xl"
                  >
                    {p.name
                      .replace(/^(Dr|Professor) /, "")
                      .split(" ")
                      .filter((n) => /^[A-Z]/.test(n))
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <p className="mt-6 font-serif text-3xl leading-tight">{p.name}</p>
                  <p className="mt-1 eyebrow text-umber">{p.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/65">{p.note}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Visit" className="container-x flex flex-col items-start gap-8 py-24 md:flex-row md:items-end md:justify-between md:py-32">
        <h2 className="max-w-3xl text-headline">
          The best way to know Artefact is to <em className="font-light">visit.</em>
        </h2>
        <ButtonLink href="/visit">Plan your visit</ButtonLink>
      </section>
    </>
  );
}
