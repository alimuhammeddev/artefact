import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Providers } from "@/components/site/Providers";
import { site } from "@/lib/content/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Artefact — Museum of Art, History & Human Heritage",
    template: "%s — Artefact",
  },
  description: site.description,
  applicationName: "Artefact",
  openGraph: {
    type: "website",
    siteName: "Artefact",
    locale: "en_GB",
    title: "Artefact — Museum of Art, History & Human Heritage",
    description: site.description,
    images: [
      {
        url: "https://images.unsplash.com/photo-1601887389937-0b02c26b602c?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "Marble head of Michelangelo's David in dramatic low light",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f5f2eb",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      // Browser extensions (password managers, Grammarly, colour pickers) add
      // attributes to <html>/<body> before hydration. This only silences
      // mismatches on these two elements' own attributes, not their children.
      suppressHydrationWarning
      className={`${cormorant.variable} ${instrument.variable} antialiased`}
    >
      <body suppressHydrationWarning className="flex min-h-svh flex-col">
        <Providers>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
