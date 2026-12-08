import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, ArrowLink } from "@/components/ui/Links";
import { unsplash } from "@/lib/content/media";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-svh items-end overflow-hidden bg-ink text-ivory">
      <Image
        src={unsplash("1566305977571-5666677c6e98")}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-25"
      />
      <div className="container-x pb-20 pt-40 md:pb-28">
        <p className="eyebrow text-ivory/60">Error 404 · Fragment missing</p>
        <h1 className="mt-6 max-w-4xl text-display">
          Some things are <em className="font-light">lost</em> to history.
        </h1>
        <p className="mt-8 max-w-lg text-lg leading-relaxed text-ivory/70">
          The page you were looking for has been moved, retired from display, or never existed.
          Let us guide you back to the collection.
        </p>
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
          <ButtonLink href="/" variant="light">
            Return home
          </ButtonLink>
          <ArrowLink href="/collections" className="text-ivory">
            Search the catalogue
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
