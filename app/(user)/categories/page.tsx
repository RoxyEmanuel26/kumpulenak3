import { sql } from "@/lib/db";
import { Metadata } from "next";
import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { CategoriesClient } from "./CategoriesClient";
import { AdsterraBanner } from "@/components/ads/AdsterraBanner";
import { TIER1_CATEGORIES } from "@/lib/category-config";
import { JsonLd } from "@/components/seo/JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://www.lusthub.web.id";

// ISR: regenerate the categories page once per day.
// Category metadata and video counts change slowly — daily refresh is sufficient.
// Eliminates per-request DB queries for stable, non-personalized content.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Free HD Porn Categories & Channels",
  description: "Browse 34 curated HD porn video categories on LustHub—European, MILF, Amateur, Blonde, Big Tits, Big Ass, Anal, Masturbation, BBW, Cuckold, and more.",
  alternates: {
    canonical: `${SITE_URL}/categories`,
    languages: {
      "x-default": `${SITE_URL}/categories`,
      en: `${SITE_URL}/categories`,
    },
  },
  openGraph: {
    title: "Free HD Porn Categories & Channels — LustHub",
    description: "Browse 34 curated HD porn video categories on LustHub—European, MILF, Amateur, Blonde, Big Tits, Big Ass, Anal, Masturbation, BBW, Cuckold, and more.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["en_GB", "en_CA", "en_AU", "de_DE", "fr_FR", "es_ES", "nl_NL"],
    url: `${SITE_URL}/categories`,
    siteName: "LustHub",
    images: [
      {
        url: `${SITE_URL}/logo.webp`,
        width: 512,
        height: 512,
        alt: "LustHub — Free HD Porn Categories & Channels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free HD Porn Categories & Channels — LustHub",
    description: "Browse 34 curated HD adult video categories organized by genre and region on LustHub.",
    images: [`${SITE_URL}/logo.webp`],
  },
};


const CATEGORY_MAPPING = [
  { name: "Japanese", imageId: "52" },
  { name: "European", imageId: "37" },
  { name: "Korean", imageId: "11" },
  { name: "Anal", imageId: "3" },
  { name: "HD Porn 1080p", imageId: "43" },
  { name: "VR Porn", imageId: "72" },
  { name: "Teen", imageId: "0" },
  { name: "Asian", imageId: "11" },
  { name: "Big Tits", imageId: "25" },
  { name: "Shemale", imageId: "24" },
  { name: "MILF", imageId: "53" },
  { name: "Ebony", imageId: "10" },
  { name: "Homemade", imageId: "12" },
  { name: "Indian", imageId: "59" },
  { name: "Interracial", imageId: "48" },
  { name: "Amateur", imageId: "1" },
  { name: "Lesbian", imageId: "6" },
  { name: "60 FPS", imageId: "67" },
  { name: "Big Ass", imageId: "44" },
  { name: "POV", imageId: "33" },
  { name: "Mature", imageId: "17" },
  { name: "Creampie", imageId: "47" },
  { name: "Hentai", imageId: "42" },
  { name: "Hardcore", imageId: "5" },
  { name: "BBW", imageId: "63" },
  { name: "Threesome", imageId: "9" },
  { name: "Latina", imageId: "54" },
  { name: "Big Dick", imageId: "7" },
  { name: "Double Penetration", imageId: "2" },
  { name: "Pornstar", imageId: "66" },
  { name: "Group Sex", imageId: "26" },
  { name: "Vintage", imageId: "57" },
  { name: "Cumshot", imageId: "4" },
  { name: "Blowjob", imageId: "8" },
  { name: "Masturbation", imageId: "28" },
  { name: "Students", imageId: "19" },
  { name: "Blonde", imageId: "37" },
  { name: "Petite", imageId: "65" },
  { name: "Webcam", imageId: "62" },
  { name: "Orgy", imageId: "58" },
  { name: "Brunette", imageId: "38" },
  { name: "Office", imageId: "23" },
  { name: "BDSM", imageId: "29" },
  { name: "Public", imageId: "15" },
  { name: "Older Men", imageId: "13" },
  { name: "Massage", imageId: "49" },
  { name: "Lingerie", imageId: "36" },
  { name: "Toys", imageId: "30" },
  { name: "Hotel", imageId: "35" },
  { name: "Squirt", imageId: "51" },
  { name: "Outdoor", imageId: "16" },
  { name: "Fat", imageId: "18" },
  { name: "Fetish", imageId: "60" },
  { name: "Redhead", imageId: "39" },
  { name: "Housewives", imageId: "20" },
  { name: "Small Tits", imageId: "50" },
  { name: "Sleep", imageId: "22" },
  { name: "Swinger", imageId: "32" },
  { name: "Tattoo", imageId: "46" },
  { name: "Fisting", imageId: "34" },
  { name: "Romantic", imageId: "55" },
  { name: "Casting", imageId: "21" },
  { name: "Pissing", imageId: "14" },
  { name: "Striptease", imageId: "41" },
  { name: "Squirting", imageId: "61" },
  { name: "Smoking", imageId: "40" },
  { name: "Behind The Scenes", imageId: "64" },
  { name: "Compilation", imageId: "27" },
  { name: "Interviews", imageId: "45" },
  { name: "Cuckold", imageId: "32" },
  { name: "Stepmom", imageId: "53" },
  { name: "Gangbang", imageId: "26" },
  { name: "Solo Male", imageId: "56" }
];

export default async function CategoriesPage() {
  // Gracefully attempt DB lookup for real video counts; fall back to static list on error.
  // Categories page MUST render even if the external PostgreSQL database is unreachable.
  let dbCategories: { name: string; count: number }[] = [];
  try {
    const rawCategories = await sql`
      SELECT c.name, COUNT(vc."videoId")::int as count
      FROM "Category" c
      LEFT JOIN "VideoCategory" vc ON vc."categoryId" = c.id
      GROUP BY c.name
      ORDER BY c.name ASC
    `;
    dbCategories = (rawCategories as unknown) as { name: string; count: number }[];
  } catch (err: any) {
    if (err?.code !== "42P01") {
      console.warn("[CategoriesPage] Database query failed, falling back to static mapping:", err?.message || err);
    }
  }

  // Clone mapping as base
  const categoryList = [...CATEGORY_MAPPING];

  // Add DB categories if they are not in the mapping list
  dbCategories.forEach((dbCat: any) => {
    const lowerName = dbCat.name.toLowerCase();
    if (lowerName === "gay") {
      return;
    }

    const exists = categoryList.some(
      (c) => c.name.toLowerCase() === lowerName
    );
    if (!exists) {
      // Generate a stable fallback image ID based on category name character code sum
      const charCodeSum = Array.from(dbCat.name as string).reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
      const fallbackIds = ["1", "3", "6", "9", "11", "12", "17", "25", "33", "47", "53", "59", "66", "72"];
      const fallbackImageId = fallbackIds[charCodeSum % fallbackIds.length];

      categoryList.push({
        name: dbCat.name,
        imageId: fallbackImageId
      });
    }
  });

  // Attach database counts
  const finalCategories = categoryList.map((cat) => {
    const dbMatch = dbCategories.find(
      (dbCat) => dbCat.name.toLowerCase() === cat.name.toLowerCase()
    );
    return {
      name: cat.name,
      imageId: cat.imageId,
      count: dbMatch ? dbMatch.count : 0
    };
  }).sort((a, b) => a.name.localeCompare(b.name));

  // ── JSON-LD Structured Data Graph ─────────────────────────────────────────
  // Combines CollectionPage, BreadcrumbList, and ItemList into a linked schema graph.
  // Enumerates all Tier-1 category pages that have dedicated SEO-optimized routes.
  // Helps Google understand /categories as a navigational hub.
  const categoriesJsonLd = [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/categories#collection`,
      "name": "Browse All Adult Video Categories",
      "description": "Browse all porn video categories on LustHub. Find exactly what you're looking for — free HD porn organized by category.",
      "url": `${SITE_URL}/categories`,
      "inLanguage": "en",
      "breadcrumb": { "@id": `${SITE_URL}/categories#breadcrumb` },
      "isPartOf": { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/categories#breadcrumb`,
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
          "name": "Categories",
          "item": `${SITE_URL}/categories`,
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/categories#itemlist`,
      "name": "Adult Video Categories — LustHub",
      "description": "Browse all adult video categories on LustHub — free HD porn organized by type.",
      "url": `${SITE_URL}/categories`,
      "numberOfItems": TIER1_CATEGORIES.length,
      "itemListElement": TIER1_CATEGORIES.map((cat, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": cat.name,
        "url": `${SITE_URL}/category/${cat.slug}`,
      })),
    },
  ];

  return (
    <>
      {/* Categories JSON-LD graph — server-side */}
      <JsonLd data={categoriesJsonLd} />
      <div className="container mx-auto max-w-7xl px-4 py-6 space-y-8">
        <header className="border-b border-white/5 pb-5 text-left space-y-2.5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-mono">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Categories</span>
          </nav>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2.5 font-heading">
            <LayoutGrid className="h-6 w-6 text-red-500 shrink-0" />
            Free HD Porn Video Categories &amp; Channels
          </h1>
          <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed max-w-3xl">
            Browse {TIER1_CATEGORIES.length} dedicated, SEO-curated HD video hubs alongside {finalCategories.length} filterable tags on LustHub. Every Tier-1 channel is backed by verified, active 720p/1080p streams—organized across American, European, specialized fetish, and global niches with zero signup required.
          </p>
        </header>

        <CategoriesClient categories={finalCategories} />

        {/* ── Semantic SSR Directory Table of all 34 Tier-1 Money Hubs ──
             Gives Googlebot substantive indexable HTML structure so /categories
             regains and holds full indexation as LustHub's topical hub directory.
        */}
        <section
          aria-label="Curated HD categories directory table"
          className="rounded-2xl bg-[#141414] border border-white/[0.07] p-4 sm:p-6 space-y-4"
        >
          <div className="space-y-1.5">
            <h2 className="font-heading text-base sm:text-lg font-bold text-white">
              Complete Directory of {TIER1_CATEGORIES.length} Curated HD Channels
            </h2>
            <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed max-w-3xl">
              Each curated channel below has its own dedicated feed with spam-filtered titles, daily upstream removal checks, and instant browser streaming on mobile and desktop.
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
              <caption className="sr-only">
                Directory of all 34 curated HD porn video categories on LustHub
              </caption>
              <thead className="bg-[#1B1B1B] text-[#B8B8B8] font-mono text-[11px] uppercase tracking-wider">
                <tr>
                  <th scope="col" className="px-3.5 py-2.5 border-b border-white/[0.07]">
                    HD Category Hub
                  </th>
                  <th scope="col" className="px-3.5 py-2.5 border-b border-white/[0.07]">
                    Group
                  </th>
                  <th scope="col" className="px-3.5 py-2.5 border-b border-white/[0.07]">
                    Matched Sub-Genres &amp; Tags
                  </th>
                  <th scope="col" className="px-3.5 py-2.5 border-b border-white/[0.07]">
                    Quality
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-[#DCDCDC]">
                {TIER1_CATEGORIES.map((cat) => (
                  <tr key={cat.slug} className="hover:bg-white/[0.03] transition-colors">
                    <th scope="row" className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                      <Link
                        href={`/category/${cat.slug}`}
                        className="text-white hover:text-[#ff6b93] hover:underline transition-colors"
                      >
                        {cat.title}
                      </Link>
                    </th>
                    <td className="px-3.5 py-2.5 whitespace-nowrap font-mono text-[11px] text-[#A8A8A8]">
                      {cat.regionGroup}
                    </td>
                    <td className="px-3.5 py-2.5 text-[#B5B5B5]">
                      {cat.queryAliases.slice(0, 5).join(", ")}
                    </td>
                    <td className="px-3.5 py-2.5 whitespace-nowrap font-mono text-[11px] text-[#C8C8C8]">
                      Free 1080p HD
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Adsterra Bottom Banner (300×250 Medium Rectangle) ─────────── */}
        <AdsterraBanner
          adKey="3f7aeb74bde61edc8e369b2303797899"
          width={300}
          height={250}
          className="flex my-4"
        />
      </div>
    </>
  );
}
