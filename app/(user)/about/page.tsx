import { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://www.lusthub.web.id";

export const metadata: Metadata = {
  title: "Platform Standards & Streaming Architecture",
  description: "Learn how LustHub curates free 1080p HD adult videos, filters dead embeds daily, and delivers fast mobile-ready streaming across US, European, and global channels.",
  alternates: {
    canonical: `${SITE_URL}/about`,
    languages: {
      "x-default": `${SITE_URL}/about`,
      en: `${SITE_URL}/about`,
    },
  },
  openGraph: {
    title: "Platform Standards & Streaming Architecture — LustHub",
    description: "Learn how LustHub curates free 1080p HD adult videos, filters dead embeds daily, and delivers fast mobile-ready streaming.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["en_GB", "en_CA", "en_AU", "de_DE", "fr_FR", "es_ES", "nl_NL"],
    url: `${SITE_URL}/about`,
    siteName: "LustHub",
  },
};

export default function AboutPage() {
  const jsonLd = [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#about`,
      "name": "About LustHub",
      "url": `${SITE_URL}/about`,
      "description": "Learn more about LustHub — a fast, automated HD porn video platform with advanced streaming and custom player solutions.",
      "isPartOf": { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/about#breadcrumb`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": SITE_URL,
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About Us",
          "item": `${SITE_URL}/about`,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="container mx-auto px-4 md:px-8 py-10 max-w-3xl text-left text-white space-y-6">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-red-600 to-purple-500 bg-clip-text text-transparent font-heading mb-4">
          Platform Standards &amp; Streaming Architecture
        </h1>
        
        <p className="text-sm text-foreground/80 leading-relaxed">
          <Link href="/" className="text-[#ff6b93] hover:text-white underline underline-offset-2 font-medium">
            LustHub&apos;s free 1080p HD video homepage
          </Link>{" "}
          is built as a fast, zero-registration adult video directory engineered for viewers across the United States, Europe, and worldwide. Every indexed scene passes automated title-quality filtering and daily upstream availability checks so visitors spend time watching verified HD streams instead of hitting dead links.
        </p>

        <h2 className="text-xl font-bold mt-6 text-white/90">How We Curate High-Definition Channels</h2>
        <ul className="list-disc pl-5 text-sm text-foreground/75 space-y-2">
          <li>Daily automated synchronization focused on top-rated 720p and 1080p releases with automatic removal of deleted upstream embeds.</li>
          <li>
            34 organized HD channels covering{" "}
            <Link href="/category/european" className="text-[#ff6b93] hover:text-white underline underline-offset-2">
              curated European 1080p adult scenes
            </Link>
            ,{" "}
            <Link href="/category/milf" className="text-[#ff6b93] hover:text-white underline underline-offset-2">
              free 1080p MILF porn videos
            </Link>
            ,{" "}
            <Link href="/category/amateur" className="text-[#ff6b93] hover:text-white underline underline-offset-2">
              real amateur HD porn videos
            </Link>
            , and{" "}
            <Link href="/category/blonde" className="text-[#ff6b93] hover:text-white underline underline-offset-2">
              hot blonde HD porn videos
            </Link>
            .
          </li>
          <li>Privacy-first architecture: zero accounts, zero login walls, and local browser storage only for optional viewing history.</li>
        </ul>

        <h2 className="text-xl font-bold mt-6 text-white/90">Explore Curated Channels &amp; Compliance</h2>
        <p className="text-sm text-foreground/80 leading-relaxed">
          Start watching immediately from the{" "}
          <Link href="/categories" className="text-[#ff6b93] hover:text-white underline underline-offset-2 font-medium">
            complete 34-channel HD category directory
          </Link>
          , or review our{" "}
          <Link href="/dmca" className="text-white hover:text-[#ff6b93] underline underline-offset-2">
            DMCA takedown policy
          </Link>{" "}
          and{" "}
          <Link href="/compliance" className="text-white hover:text-[#ff6b93] underline underline-offset-2">
            18 U.S.C. 2257 compliance statement
          </Link>
          .
        </p>
      </div>
    </>
  );
}
