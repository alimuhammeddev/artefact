import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Reveal } from "@/components/ui/Reveal";

export function Newsletter() {
  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-title"
      className="grain relative overflow-hidden bg-moss text-ivory"
    >
      <div className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-6">
          <p className="mb-6 flex items-center gap-4 eyebrow text-ivory/60">
            <span className="tabular-nums">07</span>
            <span aria-hidden className="h-px w-10 bg-ivory/30" />
            Newsletter
          </p>
          <h2 id="newsletter-title" className="text-display">
            Stay <em className="font-light">Curious.</em>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ivory/75">
            Receive exhibition announcements, cultural stories, and curated discoveries from
            Artefact.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <NewsletterForm />
        </Reveal>
      </div>
    </section>
  );
}
