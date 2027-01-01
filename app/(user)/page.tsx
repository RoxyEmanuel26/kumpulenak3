import { notFound } from "next/navigation";
import { EpornerAPI, getCuratedDbFeed, getCuratedDbVideos, isLowQualityVideoTitle } from "@/lib/api/eporner";
import { VideoGrid } from "@/components/video/VideoGrid";
import Link from "next/link";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Metadata } from "next";
import { TIER1_CATEGORIES, pickCategoryAnchor } from "@/lib/category-config";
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
      absolute: "LustHub: Free HD Porn Videos in 1080p Daily",
    },
    description: "Watch free 1080p HD porn videos on LustHub. Stream curated US, European, MILF, Amateur, and global adult videos updated daily with no registration.",
    robots: isCleanHome ? { index: true, follow: true } : { index: false, follow: true },
    alternates: {
      canonical: SITE_URL,
      languages: {
        "x-default": SITE_URL,
        en: SITE_URL,
      },
    },
    openGraph: {
      title: "LustHub: Free HD Porn Videos in 1080p Daily",
      description: "Watch free 1080p HD porn videos on LustHub. Stream curated US, European, MILF, Amateur, and global adult videos updated daily with no registration.",
      type: "website",
      locale: "en_US",
      alternateLocale: ["en_GB", "en_CA", "en_AU", "de_DE", "fr_FR", "es_ES", "nl_NL"],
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
      title: "LustHub: Free HD Porn Videos in 1080p Daily",
      description: "Watch free 1080p HD porn videos on LustHub. Curated US, European, and global channels updated daily with no signup.",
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

  const topDirectoryCategories = TIER1_CATEGORIES.filter(
    (c) => c.regionGroup === "EU/US Core"
  ).slice(0, 12);

  const feedHeading =
    order === "top-weekly"
      ? "Trending HD Videos This Week"
      : order === "most-popular"
        ? "Most Popular Free HD Videos"
        : order === "top-monthly"
          ? "Top Rated HD Videos This Month"
          : "Latest Curated HD Porn Videos";

  const homeFaqs = [
    {
      question: "Is LustHub free to watch without creating an account?",
      answer:
        "Yes. Every video across all 34 curated HD categories on LustHub streams free in 720p or 1080p directly in your browser with zero registration, subscriptions, or downloads.",
    },
    {
      question: "Which adult video categories are updated daily on LustHub?",
      answer:
        "Our automated sync prioritizes high-demand US and European hubs—including European, MILF, Amateur, Blonde, Brunette, Big Tits, Big Ass, POV, Anal, Creampie, Latina, Ebony, Masturbation, BBW, Cuckold, and Stepmom—alongside global JAV and Asian catalogs.",
    },
    {
      question: "How does LustHub keep video streams fast and free of dead links?",
      answer:
        "Every curated catalog video is filtered against spam titles and checked daily against upstream removal feeds, while thumbnails and HTML pages are cached globally for fast mobile and desktop loading.",
    },
  ];

  // ── WebSite + Organization + WebPage + ItemList JSON-LD ──────────────────
  // @graph links WebPage -> WebSite + Organization + ItemList of top hubs.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "name": "LustHub",
        "url": SITE_URL,
        "inLanguage": "en",
        "publisher": { "@id": `${SITE_URL}/#organization` },
        "description": "Free 1080p HD porn videos updated daily across US, European, and global channels. No registration required.",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "LustHub",
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/logo.webp`,
          "width": 512,
          "height": 512,
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "url": `${SITE_URL}/contact`,
          "availableLanguage": ["English"],
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        "url": SITE_URL,
        "name": "LustHub: Free HD Porn Videos in 1080p Daily",
        "description": "Watch free 1080p HD porn videos on LustHub. Stream curated US, European, MILF, Amateur, and global adult videos updated daily with no registration.",
        "inLanguage": "en",
        "isPartOf": { "@id": `${SITE_URL}/#website` },
        "about": { "@id": `${SITE_URL}/#organization` },
        "mainEntity": { "@id": `${SITE_URL}/#top-categories` },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#top-categories`,
        "name": "Top Free HD Porn Categories on LustHub",
        "numberOfItems": topDirectoryCategories.length,
        "itemListElement": topDirectoryCategories.map((cat, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": cat.title,
          "url": `${SITE_URL}/category/${cat.slug}`,
        })),
      },
    ],
  };

  return (
    <>
      {/* JSON-LD — injected server-side, invisible to users */}
      <JsonLd data={jsonLd} />

      <div className="px-3 sm:px-5 py-2.5 sm:py-4 space-y-5 sm:space-y-6">
        {/* Visible, compact semantic H1 aligned with <title> — keeps video grid above the fold */}
        <header className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-white/[0.06] pb-2.5">
          <h1 className="font-heading text-base sm:text-lg md:text-xl font-extrabold tracking-tight text-white">
            LustHub — Free HD Porn Videos in 1080p
          </h1>
          <p className="text-[11px] sm:text-xs text-[#9E9E9E]">
            Daily curated US, European &amp; global streams · No signup required
          </p>
        </header>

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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-white/[0.06]">
          <h2 className="font-heading text-sm sm:text-base font-bold tracking-tight text-[#F5F5F5] flex items-center gap-2">
            <span className="w-1 h-4 rounded-full bg-[#f6396c]" aria-hidden="true" />
            <span>{feedHeading}</span>
          </h2>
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

        {/* ── Adsterra Bottom Banner (300×250 Medium Rectangle) ───────────── */}
        <AdsterraBanner
          adKey="3f7aeb74bde61edc8e369b2303797899"
          width={300}
          height={250}
          className="flex my-4"
        />

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 pt-4 pb-6 font-semibold">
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

        {/* ── Below-Grid SSR Editorial Guide, Semantic Category Table & Visible Q&A (Page 1 only) ──
             Resolves "/" vs "/categories" brand cannibalization and gives Googlebot & AI engines
             structured topical authority without pushing videos below the fold.
        */}
        {page === 1 && order === "latest" && query === "all" && (
          <section
            aria-label="About LustHub HD video directory"
            className="mt-4 rounded-2xl bg-[#141414] border border-white/[0.07] p-4 sm:p-6 space-y-6"
          >
            <div className="space-y-2.5 max-w-4xl">
              <h2 className="font-heading text-base sm:text-lg font-bold text-white">
                Why Watch Free 1080p HD Adult Videos on LustHub?
              </h2>
              <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                LustHub is a fast, free 1080p HD porn video platform engineered for viewers across the United States, Europe, and worldwide who want instant playback without pop-up walls, broken embeds, or mandatory accounts. Our curated catalog indexes thousands of verified adult videos across 34 specialized channels—from{" "}
                <Link href="/category/european" className="text-[#ff6b93] hover:text-white underline underline-offset-2">
                  free HD European porn videos
                </Link>{" "}
                and{" "}
                <Link href="/category/milf" className="text-[#ff6b93] hover:text-white underline underline-offset-2">
                  top-rated 1080p MILF scenes
                </Link>{" "}
                to{" "}
                <Link href="/category/amateur" className="text-[#ff6b93] hover:text-white underline underline-offset-2">
                  real unscripted amateur couples
                </Link>{" "}
                and{" "}
                <Link href="/category/masturbation" className="text-[#ff6b93] hover:text-white underline underline-offset-2">
                  curated solo masturbation clips
                </Link>
                . Dead upstream streams are cleaned automatically every day so every click plays reliably on mobile and desktop.
              </p>
            </div>

            {/* Semantic SSR HTML Table — Top 12 US & European Money Hubs */}
            <div className="space-y-3">
              <h2 className="font-heading text-base sm:text-lg font-bold text-white">
                Top Curated US &amp; European HD Categories on LustHub
              </h2>
              <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
                <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                  <caption className="sr-only">
                    Summary of top curated US and European HD porn categories on LustHub
                  </caption>
                  <thead className="bg-[#1B1B1B] text-[#B8B8B8] font-mono text-[11px] uppercase tracking-wider">
                    <tr>
                      <th scope="col" className="px-3.5 py-2.5 border-b border-white/[0.07]">
                        Category Hub
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 border-b border-white/[0.07]">
                        Featured Sub-Genres
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 border-b border-white/[0.07]">
                        Playback Spec
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 border-b border-white/[0.07]">
                        Updates
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-[#DCDCDC]">
                    {topDirectoryCategories.map((cat) => (
                      <tr key={cat.slug} className="hover:bg-white/[0.03] transition-colors">
                        <th scope="row" className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                          <Link
                            href={`/category/${cat.slug}`}
                            className="text-white hover:text-[#ff6b93] hover:underline transition-colors"
                          >
                            {pickCategoryAnchor(cat, `home-table-${cat.slug}`)}
                          </Link>
                        </th>
                        <td className="px-3.5 py-2.5 text-[#B5B5B5]">
                          {cat.queryAliases.slice(0, 5).join(", ")}
                        </td>
                        <td className="px-3.5 py-2.5 whitespace-nowrap font-mono text-[11px] text-[#C8C8C8]">
                          Free 720p/1080p HD
                        </td>
                        <td className="px-3.5 py-2.5 whitespace-nowrap text-[#9E9E9E]">
                          Daily Verified
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#9E9E9E]">
                Looking for specialized niches like BBW, Cuckold, Petite, Squirt, BDSM, Gangbang, or Stepmom?{" "}
                <Link href="/categories" className="text-[#ff6b93] hover:text-white font-medium underline underline-offset-2">
                  Browse all 34 curated HD video categories
                </Link>
                .
              </p>
            </div>

            {/* Visible Q&A Section */}
            <div className="space-y-2.5">
              <h2 className="font-heading text-base sm:text-lg font-bold text-white">
                Frequently Asked Questions About LustHub
              </h2>
              <div className="space-y-2">
                {homeFaqs.map((item, idx) => (
                  <details
                    key={item.question}
                    open={idx === 0}
                    className="rounded-xl bg-[#101010] border border-white/[0.06] px-4 py-3 group"
                  >
                    <summary className="text-xs sm:text-sm font-semibold text-white cursor-pointer list-none flex items-center justify-between gap-3">
                      <span>{item.question}</span>
                      <ChevronDown className="w-4 h-4 text-[#888888] shrink-0 transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <p className="mt-2 text-xs sm:text-[13px] text-[#BDBDBD] leading-relaxed">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
