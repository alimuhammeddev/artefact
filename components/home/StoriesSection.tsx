import Image from "next/image";
import Link from "next/link";
import { StoryCard, StoryMeta } from "@/components/cards/StoryCard";
import { ArrowLink } from "@/components/ui/Links";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { StorySummary } from "@/lib/content";
import { getAuthor } from "@/lib/content";

export function StoriesSection({ stories }: { stories: StorySummary[] }) {
  const [lead, ...rest] = stories;
  const author = getAuthor(lead.author);
  return (
    <section aria-labelledby="stories-title" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Stories & Journal"
          title={<span id="stories-title">Perspectives Through Time.</span>}
          intro="Essays, research and conversations from the curators, conservators and scholars who care for the collection."
          aside={<ArrowLink href="/stories">Read the journal</ArrowLink>}
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-12">
          <article className="group relative lg:col-span-7">
            <ImageReveal>
              <div className="relative aspect-4/3 overflow-hidden bg-stone">
                <Image
                  src={lead.cover.src}
                  alt={lead.cover.alt}
                  fill
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="object-cover transition-transform duration-[1.8s] ease-museum group-hover:scale-[1.04]"
                  style={{ objectPosition: lead.cover.position }}
                />
              </div>
            </ImageReveal>
            <Reveal className="mt-8 grid gap-6 md:grid-cols-[1fr_14rem] md:gap-10">
              <div>
                <StoryMeta story={lead} />
                <h3 className="mt-4 text-title">
                  <Link href={`/stories/${lead.slug}`} className="after:absolute after:inset-0">
                    <span className="link-draw">{lead.title}</span>
                  </Link>
                </h3>
              </div>
              <div className="md:pt-9">
                <p className="text-[0.9375rem] leading-relaxed text-charcoal/65">{lead.excerpt}</p>
                {author && (
                  <p className="mt-4 text-sm text-charcoal/50">
                    By <span className="text-charcoal">{author.name}</span>
                  </p>
                )}
              </div>
            </Reveal>
          </article>

          <div className="lg:col-span-5">
            <p className="eyebrow mb-2 text-charcoal/45">Latest</p>
            <ul className="divide-y divide-charcoal/15 border-y border-charcoal/15">
              {rest.map((s, i) => (
                <li key={s.slug} className="py-7">
                  <Reveal delay={i * 0.08}>
                    <StoryCard story={s} variant="compact" />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
