import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCollections } from "@/lib/content";
import { contact, mainNav, openingHours, site, socials } from "@/lib/content/site";
import { Mark } from "./Wordmark";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow mb-6 font-sans text-ivory/45">{title}</h2>
      <ul className="space-y-3 text-[0.9375rem] text-ivory/80">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="link-draw transition-colors hover:text-ivory">
        {children}
      </Link>
    </li>
  );
}

export function Footer() {
  const collections = getCollections();
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div className="container-x pt-24 pb-10 md:pt-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Mark className="h-12 text-ivory" />
            <p className="mt-8 max-w-sm font-serif text-2xl leading-snug text-ivory/90">
              A contemporary museum of art, history and human heritage — preserving the objects
              and stories that shape who we are.
            </p>
            <Link
              href="/#newsletter"
              className="group mt-10 inline-flex items-center gap-3 eyebrow text-ivory/80 hover:text-ivory"
            >
              <span className="link-draw pb-1">Subscribe to the newsletter</span>
              <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-14 sm:grid-cols-4 lg:col-span-8">
            <FooterColumn title="Navigate">
              {mainNav.map((n) => (
                <FooterLink key={n.href} href={n.href}>
                  {n.label}
                </FooterLink>
              ))}
              <FooterLink href="/visit">Plan Your Visit</FooterLink>
            </FooterColumn>
            <FooterColumn title="Collections">
              {collections.map((c) => (
                <FooterLink key={c.slug} href={`/collections/${c.slug}`}>
                  {c.title}
                </FooterLink>
              ))}
            </FooterColumn>
            <FooterColumn title="Visit">
              {openingHours.map((h) => (
                <li key={h.days} className="leading-snug">
                  <span className="block text-ivory/50 text-sm">{h.days}</span>
                  {h.hours}
                </li>
              ))}
              <FooterLink href="/visit#accessibility">Accessibility</FooterLink>
            </FooterColumn>
            <FooterColumn title="Contact">
              <li>
                <address className="not-italic leading-relaxed">
                  {contact.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="link-draw hover:text-ivory">
                  {contact.email}
                </a>
              </li>
              <li className="text-ivory/60">{contact.phone}</li>
              <li className="eyebrow pt-1 text-[0.6rem] text-umber">Sample contact details</li>
              <li className="flex flex-wrap gap-x-4 gap-y-2 pt-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw text-sm hover:text-ivory"
                  >
                    {s.label}
                  </a>
                ))}
              </li>
            </FooterColumn>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-24 select-none overflow-hidden whitespace-nowrap text-center font-serif text-[14.5vw] leading-[0.8] text-ivory/6 uppercase md:mt-32 2xl:text-[13rem]"
        >
          Artefact
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/45 md:flex-row md:items-start md:justify-between">
          <p>
            © {site.copyrightYear} Artefact. A fictional institution created as a design and
            development concept.
          </p>
          <p className="max-w-xl md:text-right">
            Object photography and data courtesy of The Metropolitan Museum of Art Open Access
            programme (CC0). Editorial photography via Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
}
