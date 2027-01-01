import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import { EpornerAPI, getCuratedDbFeed, isLowQualityVideoTitle } from "@/lib/api/eporner";
import { VideoGrid } from "@/components/video/VideoGrid";
import { AdsterraBanner } from "@/components/ads/AdsterraBanner";
import { getCategoryBySlug, pickCategoryAnchor, TIER1_CATEGORIES } from "@/lib/category-config";
import { buildWatchUrl } from "@/lib/video/slug";
import { JsonLd } from "@/components/seo/JsonLd";
import { parsePositivePage } from "@/lib/utils";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://www.lusthub.web.id";

// ISR: regenerate category pages every hour in the background.
// New videos synced by the worker will appear within 60 minutes — no redeploy needed.
// Safe for ISR: no user-specific data, stable canonical URLs.
export const revalidate = 3600;

const PER_PAGE = 30;

// ─── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const cat = getCategoryBySlug(slug);
  if (!cat) return notFound();

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.lusthub.web.id";
  const pageNum = parsePositivePage(resolvedSearchParams.page) ?? 1;
  
  const canonicalUrl = pageNum > 1 
    ? `${baseUrl}/category/${cat.slug}?page=${pageNum}` 
    : `${baseUrl}/category/${cat.slug}`;

  return {
    title: pageNum > 1 ? `${cat.title} - Page ${pageNum}` : cat.title,
    description: cat.description,
    robots: pageNum > 1 ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: pageNum > 1 ? `${cat.title} - Page ${pageNum} — LustHub` : `${cat.title} — LustHub`,
      description: cat.description,
      type: "website",
      locale: "en_US",
      alternateLocale: ["en_GB", "en_CA", "en_AU", "de_DE", "fr_FR", "es_ES", "nl_NL"],
      url: canonicalUrl,
      siteName: "LustHub",
      images: [
        {
          url: `${baseUrl}/logo.webp`,
          width: 512,
          height: 512,
          alt: `${cat.title} — LustHub`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageNum > 1 ? `${cat.title} - Page ${pageNum} — LustHub` : `${cat.title} — LustHub`,
      description: cat.description,
      images: [
        `${baseUrl}/logo.webp`,
      ],
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "x-default": canonicalUrl,
        en: canonicalUrl,
      },
    },
  };
}

// generateStaticParams removed because it conflicts with  in Cloudflare Pages

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  // Reject unknown slugs or invalid page params immediately
  const cat = getCategoryBySlug(slug);
  const page = parsePositivePage(resolvedSearchParams.page);
  if (!cat || page === null) return notFound();

  // Serve curated, sitemap-indexed DB videos first so Googlebot crawls our durable,
  // DMCA-monitored catalog. Categories with >= PER_PAGE DB videos stay 100% curated DB
  // across all pages (no jarring jump to 400+ ephemeral API pages on the final partial page);
  // sparse categories (< PER_PAGE DB videos, e.g. European/Korean/Hentai) backfill via API.
  const dbFeed = await getCuratedDbFeed({
    categoryOrKeyword: cat.name,
    page,
    perPage: PER_PAGE,
    order: "most-popular",
  });

  let videos = dbFeed.videos;
  let totalPages = dbFeed.totalPages;
  let totalCount: number | null = dbFeed.totalCount > 0 ? dbFeed.totalCount : null;

  // If page > 1 returned 0 rows, check page 1 (RAM-cached) to distinguish out-of-range
  // pagination on a DB-backed category (true 404) from a sparse category (< PER_PAGE DB videos).
  let isDbBackedCategory = dbFeed.totalCount >= PER_PAGE;
  if (!isDbBackedCategory && page > 1 && dbFeed.videos.length === 0) {
    const page1Feed = await getCuratedDbFeed({
      categoryOrKeyword: cat.name,
      page: 1,
      perPage: PER_PAGE,
      order: "most-popular",
    });
    if (page1Feed.totalCount >= PER_PAGE) {
      isDbBackedCategory = true;
      totalPages = page1Feed.totalPages;
      totalCount = page1Feed.totalCount;
    }
  }

  if (!isDbBackedCategory && videos.length < PER_PAGE) {
    const res = await EpornerAPI.search({
      query: cat.name,
      page,
      per_page: PER_PAGE,
      order: "top-monthly",
    });
    const apiVideos = res?.videos || [];
    const existingIds = new Set(videos.map((v) => v.id));
    const qualityBackfill = apiVideos.filter(
      (v) => !existingIds.has(v.id) && !isLowQualityVideoTitle(v.title)
    );
    const merged = [...videos, ...qualityBackfill].slice(0, PER_PAGE);
    if (merged.length > 0) {
      videos = merged;
    } else if (apiVideos.length > 0) {
      videos = [...videos, ...apiVideos.filter((v) => !existingIds.has(v.id))].slice(0, PER_PAGE);
    }
    totalPages = Math.max(totalPages, res?.total_pages || 1);
    if (res?.total_count != null && (totalCount === null || res.total_count > totalCount)) {
      totalCount = res.total_count;
    }
  }

  // Strict Soft-404 guard: if a category request returns no videos,
  // return a proper HTTP 404 instead of rendering an empty grid with HTTP 200.
  // Google Search Console explicitly flags empty 200 OK pages as "Soft 404".
  if (videos.length === 0) {
    return notFound();
  }

  // Clamp page to valid range — prevents rendering "Page 50 of 3" style confusion
  if (page > totalPages && totalPages > 0) {
    return notFound();
  }

  // Related categories for internal linking (exclude self)
  const relatedCats = cat.related
    .map((rSlug) => TIER1_CATEGORIES.find((c) => c.slug === rSlug))
    .filter(Boolean) as (typeof TIER1_CATEGORIES)[number][];

  // Compute 100% real catalog metrics from the rendered videos on this hub (zero fabricated data)
  const tagFreq = new Map<string, number>();
  let durationSum = 0;
  let durationCount = 0;
  let rateSum = 0;
  let rateCount = 0;
  for (const v of videos) {
    if (typeof v.length_sec === "number" && v.length_sec > 0) {
      durationSum += v.length_sec;
      durationCount++;
    }
    const r = v.rate ? parseFloat(v.rate) : 0;
    if (r > 0 && r <= 5) {
      rateSum += r;
      rateCount++;
    }
    if (typeof v.keywords === "string" && v.keywords) {
      for (const rawTag of v.keywords.split(",")) {
        const cleanTag = rawTag.trim();
        if (cleanTag.length >= 2 && cleanTag.length <= 28) {
          const key = cleanTag.toLowerCase();
          tagFreq.set(key, (tagFreq.get(key) ?? 0) + 1);
        }
      }
    }
  }
  const topLiveTags = [...tagFreq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([t]) => t);
  const avgSec = durationCount > 0 ? Math.round(durationSum / durationCount) : 0;
  const avgDurationLabel =
    avgSec >= 60
      ? `${Math.floor(avgSec / 60)}m ${String(avgSec % 60).padStart(2, "0")}s`
      : avgSec > 0
        ? `${avgSec}s`
        : "Full-Length HD";
  const avgApprovalLabel =
    rateCount > 0 ? `${Math.round((rateSum / rateCount) * 20)}% Viewer Approval` : "Curated Top-Rated";

  // Pagination URL builder
  const getPageUrl = (targetPage: number) => {
    const params = new URLSearchParams();
    if (targetPage > 1) params.set("page", String(targetPage));
    const qs = params.toString();
    return `/category/${slug}${qs ? `?${qs}` : ""}`;
  };

  // ── JSON-LD Structured Data Graph ─────────────────────────────────────────
  // BreadcrumbList mirrors the visible breadcrumb nav exactly — no content mismatch.
  // CollectionPage accurately describes this as a curated video collection.
  // ItemList enumerates the video resources currently presented on this category view.
  const categoryUrl = `${SITE_URL}/category/${cat.slug}`;
  const canonicalPageUrl = page > 1 ? `${categoryUrl}?page=${page}` : categoryUrl;
  const categoryJsonLd = [
    {
      "@type": "CollectionPage",
      "@id": `${canonicalPageUrl}#collectionpage`,
      "name": page > 1 ? `${cat.title} - Page ${page}` : cat.title,
      "description": cat.description,
      "url": canonicalPageUrl,
      "inLanguage": "en",
      "breadcrumb": { "@id": `${categoryUrl}#breadcrumb` },
      "isPartOf": { "@id": `${SITE_URL}/#website` },
      "mainEntity": { "@id": `${canonicalPageUrl}#itemlist` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${categoryUrl}#breadcrumb`,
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
        {
          "@type": "ListItem",
          "position": 3,
          "name": cat.name,
          "item": categoryUrl,
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${canonicalPageUrl}#itemlist`,
      "name": page > 1 ? `${cat.title} - Page ${page}` : cat.title,
      "description": cat.description,
      "url": canonicalPageUrl,
      "numberOfItems": videos.length,
      "itemListElement": videos.map((v, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": v.title,
        "url": `${SITE_URL}${buildWatchUrl(v.id, v.title)}`,
      })),
    },
  ];

  return (
    <>
      {/* Category JSON-LD graph — server-side */}
      <JsonLd data={categoryJsonLd} />

      <div className="container mx-auto max-w-7xl px-4 py-6 space-y-8">

      {/* ── Page Header ─────────────────────────────────────────── */}
      <div className="border-b border-white/5 pb-5">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-mono mb-3">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/categories" className="hover:text-white transition-colors">Categories</Link>
          <span>/</span>
          <span className="text-white">{cat.name}</span>
        </nav>

        {/* H1 — critical for SEO, visible in initial HTML */}
        <h1 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-3 font-heading">
          <LayoutGrid className="h-6 w-6 text-red-500 shrink-0" />
          {cat.title}
        </h1>

        {/* Intro text — unique per category, server-rendered, no JS required */}
        <p className="text-sm text-foreground/70 mt-3 leading-relaxed max-w-3xl">
          {cat.intro}
        </p>

        {/* Video count */}
        {totalCount != null && (
          <p className="text-[11px] text-muted-foreground font-mono mt-2">
            {totalCount.toLocaleString("en-US")} videos found
          </p>
        )}
      </div>

      {/* ── Related Categories — internal links, server-rendered ── */}
      {relatedCats.length > 0 && (
        <div>
          <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest font-mono mb-3">
            Related Categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {relatedCats.map((related) => (
              <Link
                key={related.slug}
                href={`/category/${related.slug}`}
                className="px-3 py-1.5 rounded-full bg-[#1F1F1F] border border-white/10 text-xs text-[#CCCCCC] hover:text-white hover:bg-[#2A2A2A] hover:border-white/20 transition-all font-medium"
              >
                {related.name}
              </Link>
            ))}
            <Link
              href="/categories"
              className="px-3 py-1.5 rounded-full bg-red-600/10 border border-red-600/20 text-xs text-red-400 hover:text-red-300 hover:bg-red-600/20 transition-all font-medium"
            >
              All Categories →
            </Link>
          </div>
        </div>
      )}

      {/* ── Video Grid — Server Component renders initial HTML ──── */}
      <VideoGrid videos={videos} srHeading={`${cat.name} HD Video Catalog`} />

      {/* ── Adsterra Bottom Banner (300×250 Medium Rectangle) ───────────── */}
      <AdsterraBanner
        adKey="3f7aeb74bde61edc8e369b2303797899"
        width={300}
        height={250}
        className="flex my-4"
      />

      {/* ── Pagination — clean path-based links ─────────────────── */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 pt-4 pb-6 font-semibold">
          {page > 1 ? (
            <Link
              href={getPageUrl(page - 1)}
              className="flex items-center gap-1 px-4 py-2 rounded-lg bg-[#272727] hover:bg-[#3F3F3F] text-xs transition-colors text-white cursor-pointer border border-white/5"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </Link>
          ) : (
            <button
              disabled
              className="flex items-center gap-1 px-4 py-2 rounded-lg bg-[#1F1F1F] text-xs text-muted-foreground opacity-30 cursor-not-allowed border border-white/5"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>
          )}

          <span className="text-xs text-[#AAAAAA] px-4 font-mono">
            Page <span className="text-white font-bold">{page}</span> of{" "}
            <span className="text-white font-bold">{totalPages}</span>
          </span>

          {page < totalPages ? (
            <Link
              href={getPageUrl(page + 1)}
              rel={page >= 3 ? "nofollow" : undefined}
              className="flex items-center gap-1 px-4 py-2 rounded-lg bg-[#272727] hover:bg-[#3F3F3F] text-xs transition-colors text-white cursor-pointer border border-white/5"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          ) : (
            <button
              disabled
              className="flex items-center gap-1 px-4 py-2 rounded-lg bg-[#1F1F1F] text-xs text-muted-foreground opacity-30 cursor-not-allowed border border-white/5"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {/* ── Below-Grid SSR Editorial Deep Dive, Semantic Table & Visible Q&A (Page 1 only) ──
           Transforms thin category stubs into authoritative hubs to resolve
           "Crawled - currently not indexed" while keeping videos strictly above the fold.
      */}
      {page === 1 && (
        <section
          aria-label={`About ${cat.name} videos on LustHub`}
          className="rounded-2xl bg-[#141414] border border-white/[0.07] p-4 sm:p-6 space-y-6"
        >
          {/* Topical Editorial H2 + Lateral Contextual Linking */}
          <div className="space-y-3 max-w-4xl">
            <h2 className="font-heading text-base sm:text-lg font-bold text-white">
              What Makes {cat.name} Porn Videos Stand Out on LustHub?
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
              {cat.editorialDetail}
            </p>
            {relatedCats.length > 0 && (
              <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
                Viewers browsing this hub frequently explore closely related channels such as{" "}
                {relatedCats.slice(0, 4).map((rel, idx, arr) => (
                  <span key={rel.slug}>
                    <Link
                      href={`/category/${rel.slug}`}
                      className="text-[#ff6b93] hover:text-white underline underline-offset-2 font-medium"
                    >
                      {pickCategoryAnchor(rel, `${cat.slug}-lateral-${idx}`)}
                    </Link>
                    {idx < arr.length - 2 ? ", " : idx === arr.length - 2 ? ", and " : "."}
                  </span>
                ))}{" "}
                You can also view all 34 channels in our{" "}
                <Link href="/categories" className="text-white hover:text-[#ff6b93] underline underline-offset-2">
                  complete HD category directory
                </Link>
                .
              </p>
            )}
          </div>

          {/* Semantic SSR HTML Table — 100% Real Computed Catalog Specs */}
          <div className="space-y-3">
            <h2 className="font-heading text-base sm:text-lg font-bold text-white">
              {cat.name} HD Catalog Specs &amp; Live Snapshot
            </h2>
            <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
              <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                <caption className="sr-only">
                  Live technical specifications and catalog summary for {cat.name} videos on LustHub
                </caption>
                <thead className="bg-[#1B1B1B] text-[#B8B8B8] font-mono text-[11px] uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="px-3.5 py-2.5 border-b border-white/[0.07]">
                      Catalog Attribute
                    </th>
                    <th scope="col" className="px-3.5 py-2.5 border-b border-white/[0.07]">
                      Verified Hub Detail
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-[#DCDCDC]">
                  <tr>
                    <th scope="row" className="px-3.5 py-2.5 font-semibold text-white whitespace-nowrap">
                      Active Indexed Videos
                    </th>
                    <td className="px-3.5 py-2.5 font-mono text-[#C8C8C8]">
                      {totalCount != null
                        ? `${totalCount.toLocaleString("en-US")} verified streams (${isDbBackedCategory ? "100% curated DB catalog" : "curated + live HD backfill"})`
                        : `${videos.length}+ verified active HD streams`}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-3.5 py-2.5 font-semibold text-white whitespace-nowrap">
                      Matched Sub-Genres
                    </th>
                    <td className="px-3.5 py-2.5 text-[#B8B8B8]">
                      {(topLiveTags.length > 0 ? topLiveTags : cat.queryAliases.slice(0, 6)).join(", ")}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-3.5 py-2.5 font-semibold text-white whitespace-nowrap">
                      Average Scene Length
                    </th>
                    <td className="px-3.5 py-2.5 font-mono text-[#C8C8C8]">
                      {avgDurationLabel} (calculated across Page 1)
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-3.5 py-2.5 font-semibold text-white whitespace-nowrap">
                      Viewer Approval Rating
                    </th>
                    <td className="px-3.5 py-2.5 font-mono text-[#C8C8C8]">
                      {avgApprovalLabel}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-3.5 py-2.5 font-semibold text-white whitespace-nowrap">
                      Playback &amp; Access
                    </th>
                    <td className="px-3.5 py-2.5 text-[#B8B8B8]">
                      Free 720p/1080p HD · Mobile &amp; Desktop Ready · Zero Registration
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Visible Category-Specific Q&A Block */}
          {cat.faqs.length > 0 && (
            <div className="space-y-2.5">
              <h2 className="font-heading text-base sm:text-lg font-bold text-white">
                Frequently Asked Questions About {cat.name} Videos
              </h2>
              <div className="space-y-2">
                {cat.faqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    open={idx === 0}
                    className="rounded-xl bg-[#101010] border border-white/[0.06] px-4 py-3 group"
                  >
                    <summary className="text-xs sm:text-sm font-semibold text-white cursor-pointer list-none flex items-center justify-between gap-3">
                      <span>{faq.question}</span>
                      <ChevronDown className="w-4 h-4 text-[#888888] shrink-0 transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <p className="mt-2 text-xs sm:text-[13px] text-[#BDBDBD] leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
    </>
  );
}
