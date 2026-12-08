import type { Metadata } from "next";
import Image from "next/image";
import { Accessibility, Bike, Bus, Car, TrainFront } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Accordion } from "@/components/ui/Accordion";
import { ArrowLink } from "@/components/ui/Links";
import { ImageHero } from "@/components/ui/PageHeader";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { unsplash } from "@/lib/content/media";
import {
  accessibility,
  admission,
  contact,
  directions,
  faqs,
  openingHours,
  visitorGuidelines,
} from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Plan Your Visit",
  description:
    "Opening hours, admission and tickets, directions, accessibility and visitor guidelines for Artefact. Free entry to the permanent collection.",
  alternates: { canonical: "/visit" },
  openGraph: { title: "Plan Your Visit — Artefact", url: "/visit" },
};

const sections = [
  { id: "hours", label: "Hours" },
  { id: "tickets", label: "Admission" },
  { id: "getting-here", label: "Getting here" },
  { id: "accessibility", label: "Accessibility" },
  { id: "guidelines", label: "Guidelines" },
  { id: "faq", label: "FAQ" },
  { id: "enquiries", label: "Enquiries" },
];

const modeIcons = { Underground: TrainFront, Bus, Cycle: Bike, Car } as const;

function SectionTitle({ id, index, children }: { id: string; index: string; children: React.ReactNode }) {
  return (
    <div className="lg:col-span-4">
      <p className="eyebrow tabular-nums text-charcoal/45">{index}</p>
      <h2 id={id} className="mt-4 scroll-mt-16 text-title">
        {children}
      </h2>
    </div>
  );
}

export default function VisitPage() {
  const sectionClass = "container-x grid gap-10 border-t border-charcoal/15 py-20 md:py-28 lg:grid-cols-12";

  return (
    <>
      <ImageHero
        height="medium"
        image={{
          src: unsplash("1605429523419-d828acb941d9"),
          alt: "A bright, white-walled gallery with framed works and polished concrete floor",
          position: "50% 55%",
        }}
      >
        <p className="eyebrow text-ivory/70">Plan your visit</p>
        <h1 className="mt-5 max-w-4xl text-display">
          Come Closer <em className="font-light">to</em> History.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">
          Everything you need to know before you arrive. Entry to the permanent collection is
          always free.
        </p>
      </ImageHero>

      <nav aria-label="On this page" className="sticky top-18 z-30 md:top-20 border-b border-charcoal/10 bg-ivory/95 backdrop-blur-md">
        <ul className="no-scrollbar container-x flex gap-8 overflow-x-auto">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="block py-5 eyebrow text-charcoal/60 transition-colors hover:text-charcoal">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="hours" className={sectionClass}>
        <SectionTitle id="hours" index="01">
          Opening hours
        </SectionTitle>
        <div className="lg:col-span-7 lg:col-start-6">
          <dl className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {openingHours.map((h) => (
              <div key={h.days} className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-5">
                <dt className="font-serif text-2xl">
                  {h.days}
                  {h.note && <span className="ml-3 font-sans text-sm text-charcoal/50">{h.note}</span>}
                </dt>
                <dd className="text-lg tabular-nums">{h.hours}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-charcoal/60">
            Last entry 45 minutes before closing. Galleries begin to close 15 minutes before the
            museum. Closed 24 – 26 December.
          </p>
        </div>
      </section>

      <section aria-labelledby="tickets" className={sectionClass}>
        <SectionTitle id="tickets" index="02">
          Admission &amp; tickets
        </SectionTitle>
        <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
          {admission.map((a, i) => (
            <Reveal key={a.label} delay={i * 0.06}>
              <div className="flex h-full flex-col border border-charcoal/15 p-6">
                <p className="eyebrow text-charcoal/55">{a.label}</p>
                <p className="mt-6 font-serif text-4xl">{a.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/65">{a.detail}</p>
              </div>
            </Reveal>
          ))}
          <p className="text-sm leading-relaxed text-charcoal/60 sm:col-span-3">
            Exhibition tickets are sold at the Information Desk on the day, subject to
            availability. Online booking is not available on this demonstration site. Carers of
            disabled visitors go free.{" "}
            <ArrowLink href="/exhibitions" className="ml-1 align-middle">
              See exhibitions
            </ArrowLink>
          </p>
        </div>
      </section>

      <section aria-labelledby="getting-here" className={sectionClass}>
        <SectionTitle id="getting-here" index="03">
          Location &amp; directions
        </SectionTitle>
        <div className="grid gap-10 lg:col-span-7 lg:col-start-6">
          <div className="grid gap-8 sm:grid-cols-[1fr_1.2fr]">
            <div>
              <address className="font-serif text-2xl not-italic leading-snug">
                {contact.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <p className="mt-4 inline-block border border-umber/40 px-2 py-1 eyebrow text-[0.6rem] text-umber">
                Sample address — Artefact is a fictional museum
              </p>
            </div>
            <ImageReveal>
              <div className="relative aspect-4/3 bg-stone">
                <Image
                  src={unsplash("1518005020951-eccb494ad742")}
                  alt="Flowing white curved architecture against a clear blue sky"
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2">
            {directions.map((d) => {
              const Icon = modeIcons[d.mode as keyof typeof modeIcons];
              return (
                <li key={d.mode} className="flex gap-4">
                  <Icon className="mt-1 size-5 shrink-0 text-umber" strokeWidth={1.5} aria-hidden />
                  <div>
                    <p className="font-medium">{d.mode}</p>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/65">{d.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="accessibility" className={sectionClass}>
        <SectionTitle id="accessibility" index="04">
          Accessibility
        </SectionTitle>
        <div className="lg:col-span-7 lg:col-start-6">
          <p className="font-serif text-2xl leading-snug text-charcoal/85">
            We want everyone to feel welcome at Artefact. If you have access requirements, our
            visitor team is happy to help you plan.
          </p>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {accessibility.map((a) => (
              <li key={a.title} className="border-t border-charcoal/15 pt-5">
                <p className="flex items-center gap-3 font-medium">
                  <Accessibility className="size-4 text-umber" strokeWidth={1.5} aria-hidden />
                  {a.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="guidelines" className={sectionClass}>
        <SectionTitle id="guidelines" index="05">
          Visitor guidelines
        </SectionTitle>
        <ol className="lg:col-span-7 lg:col-start-6">
          {visitorGuidelines.map((g, i) => (
            <li key={g} className="flex gap-6 border-b border-charcoal/10 py-5 first:border-t">
              <span className="eyebrow pt-1.5 tabular-nums text-charcoal/40">0{i + 1}</span>
              <span className="text-lg leading-relaxed">{g}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq" className={sectionClass}>
        <SectionTitle id="faq" index="06">
          Frequently asked questions
        </SectionTitle>
        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion items={faqs} />
        </div>
      </section>

      <section aria-labelledby="enquiries" className="bg-parchment py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow tabular-nums text-charcoal/45">07</p>
            <h2 id="enquiries" className="mt-4 scroll-mt-16 text-title">
              Visitor enquiries
            </h2>
            <p className="mt-6 leading-relaxed text-charcoal/65">
              Planning a group visit, need access support, or have a question about the
              collection? Send us a message.
            </p>
            <p className="mt-6 text-sm text-charcoal/55">
              Or email{" "}
              <a href={`mailto:${contact.email}`} className="link-draw text-charcoal">
                {contact.email}
              </a>{" "}
              <span className="text-umber">(sample address)</span>
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
