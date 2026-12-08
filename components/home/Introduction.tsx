import Image from "next/image";
import { ArrowLink } from "@/components/ui/Links";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { unsplash } from "@/lib/content/media";

const stats = [
  { value: "1928", label: "Founded" },
  { value: "40,000+", label: "Objects in the collection" },
  { value: "5,000", label: "Years of human history" },
];

export function Introduction() {
  return (
    <section id="introduction" aria-labelledby="intro-title" className="py-24 md:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-10">
          <Reveal>
            <p className="mb-8 flex items-center gap-4 eyebrow text-charcoal/55">
              <span className="tabular-nums">01</span>
              <span aria-hidden className="h-px w-10 bg-charcoal/15" />
              About Artefact
            </p>
            <h2 id="intro-title" className="text-headline">
              Where Stories <em className="font-light">Become</em> History.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-md font-serif text-2xl leading-snug text-charcoal/90 md:text-[1.7rem]">
              Artefact exists to preserve, interpret and celebrate the things people have made —
              and the meanings they carry across time.
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-charcoal/65">
              Our galleries bring together sculpture, painting, photography, manuscripts and
              everyday objects from every continent. We treat each one not as a relic, but as a
              voice: evidence of how people have worshipped, ruled, remembered, traded and dreamed.
            </p>
            <ArrowLink href="/about" className="mt-10">
              Learn about Artefact
            </ArrowLink>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <ImageReveal>
            <ParallaxImage
              image={{
                src: unsplash("1564399580075-5dfe19c205f3"),
                alt: "Visitors looking at old-master paintings lit by spotlights in a dark gallery",
                position: "50% 50%",
              }}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="aspect-4/3 w-full bg-stone"
            />
          </ImageReveal>
          <div className="relative -mt-24 ml-auto w-[54%] max-w-sm sm:-mt-40 lg:-mr-10 lg:w-[46%]">
            <ImageReveal delay={0.2}>
              <div className="relative aspect-4/5 border-10 border-ivory bg-stone">
                <Image
                  src={unsplash("1564399579883-451a5d44ec08")}
                  alt="A quiet museum room with illuminated display cases and paintings"
                  fill
                  sizes="(min-width: 1024px) 24vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>
          <Reveal className="mt-10 max-w-sm border-l border-charcoal/20 pl-6 lg:-mt-40 lg:max-w-60">
            <p className="eyebrow mb-3 text-umber">Institutional statement</p>
            <p className="text-sm leading-relaxed text-charcoal/70">
              We hold our collection in trust — for the communities who made these objects, for
              the public who visit them, and for the generations who will ask new questions of
              them.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="container-x mt-24 md:mt-32">
        <Reveal>
          <dl className="grid grid-cols-1 border-t border-charcoal/15 sm:grid-cols-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="border-b border-charcoal/15 py-8 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0"
              >
                <dt className="eyebrow text-charcoal/50">{s.label}</dt>
                <dd className="mt-3 font-serif text-5xl font-light md:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
