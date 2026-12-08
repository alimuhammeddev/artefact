import { Accessibility, Clock, MapPin, Ticket } from "lucide-react";
import { ButtonLink, ArrowLink } from "@/components/ui/Links";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal } from "@/components/ui/Reveal";
import { unsplash } from "@/lib/content/media";
import { admission, contact, openingHours } from "@/lib/content/site";

export function VisitSection() {
  return (
    <section aria-labelledby="visit-title" className="bg-stone/60">
      <div className="grid lg:grid-cols-2">
        <ParallaxImage
          image={{
            src: unsplash("1572953109213-3be62398eb95"),
            alt: "A long, top-lit museum gallery lined with paintings, visitors resting on benches",
            position: "50% 50%",
          }}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-4/3 lg:aspect-auto lg:min-h-full"
          strength={6}
        />

        <div className="px-5 py-20 md:px-10 md:py-28 xl:px-20 xl:py-32">
          <Reveal>
            <p className="mb-6 flex items-center gap-4 eyebrow text-charcoal/55">
              <span className="tabular-nums">06</span>
              <span aria-hidden className="h-px w-10 bg-charcoal/15" />
              Visit Artefact
            </p>
            <h2 id="visit-title" className="text-headline">
              Come Closer <em className="font-light">to</em> History.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-charcoal/65">
              Entry to the permanent collection is always free. Plan ahead for special
              exhibitions, family days and our Friday late openings.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            <Reveal>
              <h3 className="flex items-center gap-3 eyebrow font-sans text-charcoal/55">
                <Clock className="size-4" strokeWidth={1.5} aria-hidden /> Opening hours
              </h3>
              <dl className="mt-5 space-y-2.5 text-[0.9375rem]">
                {openingHours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 border-b border-charcoal/10 pb-2.5">
                    <dt className="text-charcoal/65">{h.days}</dt>
                    <dd className="text-right">{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="flex items-center gap-3 eyebrow font-sans text-charcoal/55">
                <Ticket className="size-4" strokeWidth={1.5} aria-hidden /> Admission
              </h3>
              <dl className="mt-5 space-y-2.5 text-[0.9375rem]">
                {admission.slice(0, 2).map((a) => (
                  <div key={a.label} className="border-b border-charcoal/10 pb-2.5">
                    <dt className="flex justify-between gap-4">
                      <span className="text-charcoal/65">{a.label}</span>
                      <span>{a.price}</span>
                    </dt>
                    <dd className="mt-1 text-xs text-charcoal/50">{a.detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.12}>
              <h3 className="flex items-center gap-3 eyebrow font-sans text-charcoal/55">
                <MapPin className="size-4" strokeWidth={1.5} aria-hidden /> Location
              </h3>
              <address className="mt-5 not-italic text-[0.9375rem] leading-relaxed">
                {contact.addressLines.slice(1).map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <span className="mt-2 block text-xs text-charcoal/50">
                  Sample address · Museum Quarter station, 4 min walk
                </span>
              </address>
            </Reveal>
            <Reveal delay={0.16}>
              <h3 className="flex items-center gap-3 eyebrow font-sans text-charcoal/55">
                <Accessibility className="size-4" strokeWidth={1.5} aria-hidden /> Accessibility
              </h3>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-charcoal/75">
                Step-free throughout, with free wheelchair loan, quiet hours on Sunday mornings and
                monthly BSL tours.
              </p>
              <ArrowLink href="/visit#accessibility" className="mt-4">
                Access information
              </ArrowLink>
            </Reveal>
          </div>

          <Reveal className="mt-14">
            <ButtonLink href="/visit" variant="solid">
              Plan Your Visit
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
