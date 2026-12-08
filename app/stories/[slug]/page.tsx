import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArtefactCard } from "@/components/cards/ArtefactCard";
import { StoryCard } from "@/components/cards/StoryCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DetailFallback } from "@/components/ui/DetailFallback";
import { ArrowLink } from "@/components/ui/Links";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getArtefactsBySlugs,
  getAuthor,
  getExhibition,
  getRelatedStories,
  getStories,
  getStory,
} from "@/lib/content";
import type { StoryBlock } from "@/lib/content/types";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return getStories().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/stories/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const story = getStory(slug);
  if (!story) return { title: "Story not found" };
  const author = getAuthor(story.author);
  return {
    title: story.title,
    description: story.excerpt,
    authors: author ? [{ name: author.name }] : undefined,
    alternates: { canonical: `/stories/${slug}` },
    openGraph: {
      type: "article",
      title: story.title,
      description: story.excerpt,
      url: `/stories/${slug}`,
      publishedTime: story.date,
      authors: author ? [author.name] : undefined,
      images: [{ url: story.cover.src, alt: story.cover.alt }],
    },
  };
}

function Block({ block, index }: { block: StoryBlock; index: number }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "quote":
      return (
        <blockquote className="my-14 border-y border-charcoal/15 py-10 md:-mx-16">
          <p className="font-serif text-[1.9rem] leading-tight text-charcoal md:text-[2.4rem]">
            “{block.text}”
          </p>
          {block.cite && <footer className="mt-5 eyebrow text-charcoal/55">— {block.cite}</footer>}
        </blockquote>
      );
    case "image":
      return (
        <figure className="my-14 md:-mx-24 lg:-mx-40">
          <div className="relative aspect-3/2 bg-stone">
            <Image
              src={block.image.src}
              alt={block.image.alt}
              fill
              sizes="(min-width: 1024px) 1000px, 100vw"
              className={block.image.src.includes("metmuseum") ? "object-contain bg-plate p-[6%]" : "object-cover"}
              style={{ objectPosition: block.image.position }}
            />
          </div>
          <figcaption className="mt-3 text-sm text-charcoal/55">{block.caption}</figcaption>
        </figure>
      );
    default:
      return (
        <p
          className={
            index === 0
              ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.6rem] first-letter:leading-[0.8] first-letter:text-umber"
              : undefined
          }
        >
          {block.text}
        </p>
      );
  }
}

/**
 * The page shell is shared by every storie URL, so the slug is read
 * inside a Suspense boundary. Each known slug is still prerendered in full
 * at build time via generateStaticParams.
 */
export default function StoryPage(props: PageProps<"/stories/[slug]">) {
  return (
    <Suspense fallback={<DetailFallback variant="plain" />}>
      <StoryDetail params={props.params} />
    </Suspense>
  );
}

async function StoryDetail({ params }: Pick<PageProps<"/stories/[slug]">, "params">) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  const author = getAuthor(story.author);
  const objects = getArtefactsBySlugs(story.artefacts ?? []);
  const exhibitions = (story.exhibitions ?? []).map(getExhibition).filter((e) => e !== undefined);
  const related = getRelatedStories(story);

  return (
    <article className="pt-28 md:pt-36">
      <ReadingProgress />

      <header className="container-x">
        <Breadcrumbs items={[{ label: "Stories", href: "/stories" }, { label: story.category }]} />
        <div className="mx-auto mt-14 max-w-4xl text-center md:mt-20">
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 eyebrow text-charcoal/55">
            <span className="text-umber">{story.category}</span>
            <span aria-hidden>·</span>
            <time dateTime={story.date}>{formatDate(story.date)}</time>
            <span aria-hidden>·</span>
            <span>{story.readingTime} min read</span>
          </p>
          <h1 className="mt-8 text-headline">{story.title}</h1>
          <p className="mx-auto mt-8 max-w-2xl font-serif text-2xl leading-snug text-charcoal/75 md:text-[1.75rem]">
            {story.standfirst}
          </p>
          {author && (
            <p className="mt-8 text-sm text-charcoal/60">
              By <span className="font-medium text-charcoal">{author.name}</span> — {author.role}
            </p>
          )}
        </div>
      </header>

      <div className="container-x mt-14 md:mt-20">
        <ParallaxImage
          image={story.cover}
          sizes="(min-width: 1536px) 1400px, 100vw"
          className="aspect-4/3 bg-stone md:aspect-21/9"
          strength={6}
          preload
        />
      </div>

      <div className="container-x">
        <div className="prose-museum mx-auto max-w-2xl py-16 md:py-24">
          {story.body.map((block, i) => (
            <Block key={i} block={block} index={i} />
          ))}
        </div>

        {author && (
          <aside
            aria-label="About the author"
            className="mx-auto flex max-w-2xl gap-5 border-y border-charcoal/15 py-8"
          >
            <span
              aria-hidden
              className="flex size-14 shrink-0 items-center justify-center rounded-full bg-stone font-serif text-xl"
            >
              {author.name.replace("Dr ", "").split(" ").map((n) => n[0]).join("")}
            </span>
            <div>
              <p className="eyebrow text-charcoal/50">Written by</p>
              <p className="mt-1 font-serif text-2xl">{author.name}</p>
              <p className="text-sm text-charcoal/55">{author.role}</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-charcoal/70">{author.bio}</p>
            </div>
          </aside>
        )}

        {exhibitions.length > 0 && (
          <div className="mx-auto mt-10 max-w-2xl">
            <p className="eyebrow text-charcoal/50">Related exhibition{exhibitions.length > 1 ? "s" : ""}</p>
            <ul className="mt-3 space-y-2">
              {exhibitions.map((e) => (
                <li key={e.slug}>
                  <ArrowLink href={`/exhibitions/${e.slug}`} className="normal-case tracking-normal text-base font-serif">
                    {e.title}
                  </ArrowLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {objects.length > 0 && (
        <section aria-labelledby="story-objects" className="mt-24 bg-parchment py-20 md:py-28">
          <div className="container-x">
            <SectionHeading eyebrow="In this story" title={<span id="story-objects">Objects mentioned</span>} />
            <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:gap-x-8 lg:grid-cols-4">
              {objects.map((a, i) => (
                <li key={a.slug}>
                  <Reveal delay={i * 0.06}>
                    <ArtefactCard artefact={a} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="related-stories" className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Keep reading"
          title={<span id="related-stories">Related stories</span>}
          aside={<ArrowLink href="/stories">All stories</ArrowLink>}
        />
        <ul className="mt-12 grid gap-14 md:grid-cols-2 lg:grid-cols-3">
          {related.map((s) => (
            <li key={s.slug}>
              <StoryCard story={s} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
