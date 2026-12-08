import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StoriesBrowser } from "@/components/browse/StoriesBrowser";
import { StoryMeta } from "@/components/cards/StoryCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { getAuthor, getAuthors, getFeaturedStory, getStories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Stories & Journal",
  description:
    "Essays, research, interviews and field notes from Artefact's curators and conservators — perspectives on art, history and cultural heritage.",
  alternates: { canonical: "/stories" },
  openGraph: { title: "Stories & Journal — Artefact", url: "/stories" },
};

export default function StoriesPage() {
  const featured = getFeaturedStory();
  const author = getAuthor(featured.author);
  const stories = getStories();
  const authorNames = Object.fromEntries(getAuthors().map((a) => [a.id, a.name]));

  return (
    <>
      <PageHeader
        eyebrow="The Artefact Journal"
        title={
          <>
            Perspectives <em className="font-light">Through</em> Time
          </>
        }
        intro="Essays, research, conversations and field notes from the people who study, care for and question our collection."
      />

      <section aria-labelledby="featured-story" className="container-x">
        <article className="group relative grid gap-10 border-t border-charcoal/15 pt-10 lg:grid-cols-12">
          <Reveal className="order-2 flex flex-col justify-between gap-10 lg:order-1 lg:col-span-5">
            <div>
              <p className="eyebrow text-charcoal/50">Featured story</p>
              <StoryMeta story={featured} className="mt-8" />
              <h2 id="featured-story" className="mt-5 text-headline">
                <Link href={`/stories/${featured.slug}`} className="after:absolute after:inset-0">
                  <span className="link-draw">{featured.title}</span>
                </Link>
              </h2>
              <p className="mt-8 font-serif text-2xl leading-snug text-charcoal/80">{featured.standfirst}</p>
            </div>
            {author && (
              <div className="flex items-center gap-4 border-t border-charcoal/15 pt-6">
                <span
                  aria-hidden
                  className="flex size-12 items-center justify-center rounded-full bg-stone font-serif text-lg"
                >
                  {author.name.replace("Dr ", "").split(" ").map((n) => n[0]).join("")}
                </span>
                <span>
                  <span className="block font-medium">{author.name}</span>
                  <span className="text-sm text-charcoal/55">{author.role}</span>
                </span>
              </div>
            )}
          </Reveal>
          <ImageReveal className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative aspect-4/3 overflow-hidden bg-stone lg:aspect-[5/4]">
              <Image
                src={featured.cover.src}
                alt={featured.cover.alt}
                fill
                preload
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1.8s] ease-museum group-hover:scale-[1.03]"
                style={{ objectPosition: featured.cover.position }}
              />
            </div>
          </ImageReveal>
        </article>
      </section>

      <section aria-label="All stories" className="container-x py-24 md:py-32">
        <h2 className="mb-12 text-headline">All articles</h2>
        <StoriesBrowser stories={stories} authors={authorNames} />
      </section>
    </>
  );
}
