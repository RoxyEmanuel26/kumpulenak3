/**
 * app/robots.ts
 *
 * Robots.txt configuration for LustHub.
 *
 * CRAWL BUDGET & INDEXING STRATEGY:
 * We explicitly disallow routes that waste Google's crawl budget —
 * pages that are non-indexable, user-specific, or are parameterized
 * variants of indexable pages that don't add unique SEO value.
 *
 * Disallowed routes and reasoning:
 *   /api/       → Internal API endpoints, never indexable
 *   /results    → Internal search results (crawl trap; de-indexed via noindex)
 *   /library    → User-specific localStorage library, no SEO value
 *   /*?order=*  → Parameterized homepage sort-order duplicate feeds
 *   /*?lq=*     → Quality filter parameter variants
 *   /*?q=*      → Legacy homepage query variants
 *   /*?gay=*    → Unused filter parameter variants
 *
 * Intentionally allowed (not disallowed):
 *   /watch?v=*  → Legacy query URLs resolve via 1-hop 308 permanentRedirect to canonical
 *                 `/watch/{slug}-{id}` so Googlebot can consolidate old backlinks cleanly.
 *   /category/*?page=* → Paginated category pages emit `<meta name="robots" content="noindex, follow">`
 *                        so Googlebot can drop deep pagination cleanly from the index.
 *
 * Primary SEO targets (fully crawlable & indexed):
 *   /                       → Homepage (ISR 30 min)
 *   /category/*             → Tier-1 category landing pages (ISR 1 hr)
 *   /categories             → All categories hub (ISR 24 hr)
 *   /watch/*                → Canonical video player pages with VideoObject schema
 *
 * DOMAIN NORMALIZATION:
 *   Canonical domain: https://www.lusthub.web.id
 *   Apex to WWW redirect: lusthub.web.id/* → https://www.lusthub.web.id/* (301)
 */
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.lusthub.web.id";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: [
          // API routes — internal backend endpoints, never public
          "/api/",
          // Internal search results — already de-indexed via noindex and removed from
          // internal anchor tags; disallow stops crawlers wasting crawl budget on 1,180+
          // parameterized /results?search_query=... trap URLs.
          "/results",
          // Personal client-side watch history/favorites — no SEO value
          "/library",
          // Parameterized homepage sort/filter variants — duplicate feeds that leak
          // ephemeral non-DB Eporner videos into Googlebot's crawl queue.
          "/*?order=*",
          "/*?lq=*",
          "/*?q=*",
          "/*?gay=*",
        ],
      },
    ],
    // Sitemap index — Google discovers all segmented sitemaps from here
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
