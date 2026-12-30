import { notFound } from "next/navigation";
import { EpornerAPI, getCuratedDbFeed, getCuratedDbVideos, isLowQualityVideoTitle } from "@/lib/api/eporner";
import { VideoGrid } from "@/components/video/VideoGrid";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Metadata } from "next";
import { TIER1_CATEGORIES } from "@/lib/category-config";
import { ContinueWatching } from "@/components/video/ContinueWatching";
import { AdsterraBanner } from "@/components/ads/AdsterraBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { parsePositivePage, isInvalidSearchQuery } from "@/lib/utils";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://www.lusthub.web.id";

// ISR: regenerate homepage every 30 minutes in the background.
// Shows freshly synced videos without requiring a full redeploy.
// 1800 seconds = 30 minutes — appropriate for a "latest videos" feed.
export const revalidate = 1800;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    page?: string;
    order?: string;
    lq?: string;
  }>;
}): Promise<Metadata> {
  const resolved = await searchParams;
  const page = parsePositivePage(resolved.page) ?? 1;
  const order = resolved.order || "latest";
  const hasQuery = Boolean(resolved.q?.trim() && resolved.q.trim() !== "all");
  const hasNonDefaultLq = Boolean(resolved.lq && resolved.lq !== "1");
  const isCleanHome = page === 1 && order === "latest" && !hasQuery && !hasNonDefaultLq;

  return {
    title: {
      absolute: "LustHub — Free HD Porn Videos",
    },
    description: "Watch the latest and most popular free HD porn videos on LustHub. New videos added daily, free streaming, no registration required.",
    robots: isCleanHome ? { index: true, follow: true } : { index: false, follow: true },
    alternates: {
      canonical: SITE_URL,
      languages: {
        "x-default": SITE_URL,
        en: SITE_URL,
      },
    },
    openGraph: {
      title: "LustHub — Free HD Porn Videos",
      description: "Watch the latest and most popular free HD porn videos on LustHub. New videos added daily, free streaming, no registration required.",
      type: "website",
      locale: "en_US",
      alternateLocale: ["en_GB", "de_DE", "fr_FR", "es_ES", "ja_JP", "ko_KR", "id_ID"],
      url: SITE_URL,
      siteName: "LustHub",
      images: [
        {
          url: "/logo.webp",
          width: 512,
          height: 512,
          alt: "LustHub — Free HD Porn Videos",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "LustHub — Free HD Porn Videos",
      description: "Watch the latest and most popular free HD porn videos on LustHub. New videos added daily, free streaming, no registration required.",
      images: ["/logo.webp"],
    },
  };
}

export default async function UserHome({
  searchParams,
}: {
  searchParams: Promise<{ 
    q?: string; 
    page?: string; 
    order?: string;
    lq?: string;
  }>;
}) {
  const resolvedSearchParams = await searchParams;
  const rawQuery = resolvedSearchParams.q;
  const page = parsePositivePage(resolvedSearchParams.page);
  if (page === null || isInvalidSearchQuery(rawQuery)) {
    return notFound();
  }
  const query = rawQuery?.trim() || "all";
  const VALID_ORDERS = new Set([
    "latest",
    "top-weekly",
    "top-monthly",
    "most-popular",
    "longest",
    "shortest",
  ] as const);
  const order = (
    resolvedSearchParams.order &&
    VALID_ORDERS.has(resolvedSearchParams.order as "latest" | "top-weekly" | "top-monthly" | "most-popular" | "longest" | "shortest")
      ? resolvedSearchParams.order
      : "latest"
  ) as "latest" | "top-weekly" | "top-monthly" | "most-popular" | "longest" | "shortest";
  const lqRaw = resolvedSearchParams.lq?.trim();
  const lq: 0 | 1 | 2 = lqRaw === "0" ? 0 : lqRaw === "2" ? 2 : 1;
  const per_page = 30; 

  const showFeaturedRow = page === 1 && order === "latest" && query === "all";
  const useCuratedDb = query === "all" && (order === "latest" || order === "most-popular");

  let featuredVideos = showFeaturedRow ? await getCuratedDbVideos({ limit: 8 }) : [];
  let rawVideos: Awaited<ReturnType<typeof getCuratedDbVideos>> = [];
  let totalPages = 1;
  let dbCatalogActive = false;

  if (useCuratedDb) {
    // Serve curated, sitemap-listed, DMCA-monitored DB videos first so Googlebot focuses
    // crawl budget on our durable catalog instead of ephemeral 0-view Eporner uploads.
    const dbOrder = order === "most-popular" ? "most-popular" : "latest";
    const dbFeed = await getCuratedDbFeed({
      page,
      perPage: showFeaturedRow ? per_page + 8 : per_page,
      order: dbOrder,
    });
    if (dbFeed.totalCount > 0 && dbFeed.videos.length > 0) {
      dbCatalogActive = true;
      rawVideos = dbFeed.videos;
      // Compute totalPages consistently using per_page (30) across all pages so
      // Page 1 and Page 2..N never report conflicting page counts or jump to Eporner API.
      totalPages = Math.max(1, Math.ceil(dbFeed.totalCount / per_page));
    } else if (page > 1 && dbFeed.videos.length === 0) {
      // Distinguish out-of-range pagination on a healthy DB catalog (true 404)
      // from a genuinely unreachable DB (fallback to EpornerAPI).
      const page1Feed = await getCuratedDbFeed({
        page: 1,
        perPage: per_page,
        order: dbOrder,
      });
      if (page1Feed.totalCount > 0) {
        dbCatalogActive = true;
        totalPages = Math.max(1, Math.ceil(page1Feed.totalCount / per_page));
      }
    }
  }

  if (!dbCatalogActive && rawVideos.length === 0) {
    const res = await EpornerAPI.search({
      query,
      page,
      per_page,
      order,
      lq,
    });
    const fetched = res?.videos || [];
    const qualityFiltered = fetched.filter((v) => !isLowQualityVideoTitle(v.title));
    rawVideos = qualityFiltered.length >= 12 ? qualityFiltered : fetched;
    totalPages = res?.total_pages || 1;
  }

  if (showFeaturedRow && featuredVideos.length === 0 && rawVideos.length > 0) {
    featuredVideos = rawVideos.slice(0, 8);
  }

  const featuredIdSet = new Set(featuredVideos.map((v) => v.id));
  const videos = showFeaturedRow && featuredVideos.length > 0
    ? rawVideos.filter((v) => !featuredIdSet.has(v.id)).slice(0, per_page)
    : rawVideos.slice(0, per_page);

  // Prevent Soft 404 on explicit query/pagination variants while keeping bare `/` resilient
  const hasExplicitQuery = Boolean(rawQuery?.trim() && rawQuery.trim() !== "all");
  if ((hasExplicitQuery || page > 1) && (videos.length === 0 || (totalPages > 0 && page > totalPages))) {
    return notFound();
  }

  // Helper to build page URL
  const getPageUrl = (targetPage: number) => {
    const params = new URLSearchParams();
    if (query !== "all") params.set("q", query);
    if (order !== "latest") params.set("order", order);
    if (lq !== 1) params.set("lq", lq.toString());
    params.set("page", targetPage.toString());
    return `/?${params.toString()}`;
  };

  // ── WebSite + Organization JSON-LD ────────────────────────────────────────
  // @graph bundles both types in one script tag to avoid multiple LD+JSON blocks.
  // SearchAction is omitted: Google discontinued Sitelinks Searchbox (Nov 2024)
  // and /results is intentionally disallowed in robots.txt.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "name": "LustHub",
        "url": SITE_URL,
        "inLanguage": "en",
        "description": "Free HD porn videos updated daily. No registration required.",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "LustHub",
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          // /logo.webp exists in public/ — use this as the brand logo.
          // Google recommends a rectangular logo for Knowledge Panel eligibility.
          "url": `${SITE_URL}/logo.webp`,
          "width": 512,
          "height": 512,
        },
      },
    ],
  };

  return (
    <>
      {/* JSON-LD — injected server-side, invisible to users */}
      <JsonLd data={jsonLd} />

      <div className="px-3 sm:px-5 py-2.5 sm:py-4 space-y-5 sm:space-y-6">
        {/* H1 — required for SEO; styled small and unobtrusive */}
        <h1 className="sr-only">Latest Free HD Porn Videos</h1>

        {/* ── Category Topic Strip (YouTube-style 1-row swipeable chips on mobile/tablet) ──
             Keeps all 25 Tier-1 category <Link>s in SSR HTML (1-click crawl depth) while
             eliminating the 6-row pill wall on phone screens so videos sit right above the fold.
        */}
        {page === 1 && (
          <nav aria-label="Featured categories" className="relative">
            <div className="flex flex-nowrap lg:flex-wrap items-center gap-2 overflow-x-auto lg:overflow-visible no-scrollbar -mx-3 px-3 sm:mx-0 sm:px-0 py-0.5">
              <Link
                href="/"
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 whitespace-nowrap transition-all ${
                  order === "latest" && query === "all"
                    ? "bg-white text-black shadow-xs"
                    : "bg-[#1B1B1B] text-[#D4D4D4] border border-white/[0.08] hover:bg-[#262626] hover:text-white"
                }`}
              >
                All
              </Link>
              {TIER1_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="px-3.5 py-1.5 rounded-full bg-[#1B1B1B] border border-white/[0.08] text-xs text-[#D4D4D4] hover:text-white hover:bg-[#262626] hover:border-[#f6396c]/40 active:scale-[0.97] transition-all font-medium shrink-0 whitespace-nowrap"
                >
                  {cat.name}
                </Link>
              ))}
              <Link
                href="/categories"
                className="px-3.5 py-1.5 rounded-full bg-[#f6396c]/15 border border-[#f6396c]/30 text-xs text-[#ff6b93] hover:text-white hover:bg-[#f6396c]/25 transition-all font-semibold shrink-0 whitespace-nowrap"
              >
                All Categories →
              </Link>
            </div>
          </nav>
        )}

        {/* ── Continue Watching (sleek compact resume cards for returning visitors) ── */}
        {page === 1 && <ContinueWatching />}

        {/* ── Featured HD Videos (Horizontal snap carousel on phone, 4-col grid on tablet/PC) ── */}
        {showFeaturedRow && featuredVideos.length > 0 && (
          <section aria-label="Featured HD videos" className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-heading text-sm sm:text-base font-bold tracking-tight text-[#F5F5F5] flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#f6396c]" aria-hidden="true" />
                <span>Featured HD Videos</span>
              </h2>
              <span className="text-[11px] text-[#8E8E8E] sm:hidden">
                Swipe →
              </span>
              <Link
                href="/categories"
                className="hidden sm:inline text-xs font-medium text-[#ff6b93] hover:text-white transition-colors"
              >
                Explore Categories →
              </Link>
            </div>
            <VideoGrid videos={featuredVideos} showNativeAd={false} carouselOnMobile />
          </section>
        )}

        {/* ── Curated Feed Switcher (Latest / Trending / Popular / Top Rated) ── */}
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/[0.06]">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-3 px-3 sm:mx-0 sm:px-0 py-1">
            {[
              { label: "Latest", value: "latest", href: "/" },
              { label: "Trending", value: "top-weekly", href: "/?order=top-weekly" },
              { label: "Most Popular", value: "most-popular", href: "/?order=most-popular" },
              { label: "Top Rated", value: "top-monthly", href: "/?order=top-monthly" },
            ].map((tab) => {
              const isActive = order === tab.value;
              return (
                <Link
                  key={tab.value}
                  href={tab.href}
                  rel={tab.href.includes("?order=") ? "nofollow" : undefined}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-[#f6396c] text-white font-semibold shadow-[0_6px_18px_-6px_rgba(246,57,108,0.65)]"
                      : "bg-[#181818] text-[#CCCCCC] hover:text-white hover:bg-[#242424] border border-white/[0.07]"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Grid Video Container */}
        <VideoGrid
          videos={videos}
        />

        {/* ── Partner 4K UHD & Specialty Hubs (Editorial Dofollow) ───────── */}
        {page === 1 && (
          <section
            aria-label="Partner 4K and specialty video directories"
            className="rounded-xl bg-[#161616] border border-white/[0.07] p-4 space-y-2.5"
          >
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#B8B8B8]">
              Explore Specialty 4K UHD &amp; Performer Directories
            </h2>
            <nav
              aria-label="Partner specialty hubs"
              className="flex flex-wrap items-center gap-2"
            >
              <a
                href="https://www.lusthub.my.id/4k"
                target="_blank"
                rel="noopener"
                className="px-3.5 py-1.5 rounded-full bg-[#1F1F1F] border border-white/[0.08] text-xs text-[#E5E5E5] hover:text-white hover:bg-[#2A2A2A] hover:border-[#f6396c]/50 transition-all font-medium"
              >
                4K UHD &amp; 60fps Video Hub
              </a>
              <a
                href="https://www.lusthub.my.id/pornstar"
                target="_blank"
                rel="noopener"
                className="px-3.5 py-1.5 rounded-full bg-[#1F1F1F] border border-white/[0.08] text-xs text-[#E5E5E5] hover:text-white hover:bg-[#2A2A2A] hover:border-[#f6396c]/50 transition-all font-medium"
              >
                94 Verified Pornstar Archives
              </a>
              <a
                href="https://www.lusthub.my.id/longest"
                target="_blank"
                rel="noopener"
                className="px-3.5 py-1.5 rounded-full bg-[#1F1F1F] border border-white/[0.08] text-xs text-[#E5E5E5] hover:text-white hover:bg-[#2A2A2A] hover:border-[#f6396c]/50 transition-all font-medium"
              >
                Full-Length 20m+ Uncut Movies
              </a>
            </nav>
          </section>
        )}

        {/* ── Adsterra Bottom Banner (300×250 Medium Rectangle) ───────────── */}
        <AdsterraBanner
          adKey="3f7aeb74bde61edc8e369b2303797899"
          width={300}
          height={250}
          className="flex my-4"
        />

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 pt-6 pb-12 font-semibold">
            {page > 1 ? (
              <Link
                href={getPageUrl(page - 1)}
                rel={page > 2 ? "nofollow" : undefined}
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
                rel="nofollow"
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
      </div>
    </>
  );
}
