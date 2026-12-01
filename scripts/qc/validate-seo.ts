import { sql } from "../../lib/db";
import { TIER1_CATEGORIES } from "../../lib/category-config";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://www.lusthub.web.id";

const REQUIRED_TAGS = [
  { name: "Title", regex: /<title[^>]*>([\s\S]*?)<\/title>/i },
  { name: "Meta Description", regex: /<meta\s+name="description"\s+content="([^"]*)"/i },
  { name: "Canonical URL", regex: /<link\s+rel="canonical"\s+href="([^"]*)"/i },
  { name: "OpenGraph Title", regex: /<meta\s+property="og:title"\s+content="([^"]*)"/i },
  { name: "JSON-LD Schema", regex: /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i },
];

async function validateUrl(url: string, isVideo = false) {
  console.log(`\n🔍 Validating SEO for: ${url}`);
  try {
    let res = await fetch(url);
    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status}`);
    }
    let html = await res.text();
    let finalUrl = res.url; // Capture URL after any HTTP redirects

    // Handle Next.js App Router streaming redirects (meta refresh)
    const metaRefreshMatch = html.match(/<meta[^>]*http-equiv="refresh"[^>]*content="[^"]*url=([^"]+)"[^>]*>/i);
    if (metaRefreshMatch && metaRefreshMatch[1]) {
      const redirectUrl = new URL(metaRefreshMatch[1], finalUrl).toString();
      res = await fetch(redirectUrl);
      if (!res.ok) {
        throw new Error(`HTTP Error after meta refresh: ${res.status}`);
      }
      html = await res.text();
      finalUrl = res.url;
    }

    let allPassed = true;
    for (const tag of REQUIRED_TAGS) {
      if (tag.name === "JSON-LD Schema" && !isVideo) {
        continue; 
      }

      const match = html.match(tag.regex);
      if (match && match[1]) {
        console.log(`  ✅ ${tag.name} found.`);
        if (tag.name === "Canonical URL") {
          const canonicalUrl = match[1];
          const expectedPath = new URL(finalUrl).pathname; // Check against final redirected path
          const canonicalPath = new URL(canonicalUrl).pathname;
          if (expectedPath !== canonicalPath) {
            console.error(`  ❌ Canonical Mismatch: expected path ${expectedPath}, got ${canonicalPath}`);
            allPassed = false;
          }
        }
      } else {
        console.error(`  ❌ Missing ${tag.name}`);
        allPassed = false;
      }
    }

    // Verify rendered <img> tags do not leak raw third-party Eporner thumbnail URLs
    const rawThumbImgs = Array.from(html.matchAll(/<img[^>]+src="([^"]+)"/gi))
      .map((m) => m[1])
      .filter((src) => /static-[a-z0-9-]+-cdn\.eporner\.com\/thumbs/i.test(src));
    if (rawThumbImgs.length > 0) {
      console.error(`  ❌ Found ${rawThumbImgs.length} raw Eporner <img> thumbnail URLs (expected /thumbs/ proxy)`);
      allPassed = false;
    } else {
      console.log(`  ✅ Zero raw Eporner <img> thumbnail leaks.`);
    }

    // Verify sitewide external partner links include nofollow
    const dofollowExternal = Array.from(
      html.matchAll(/<a[^>]+href="(https?:\/\/(?:www\.)?(?:nicevx\.com|missav-j\.com)[^"]*)"[^>]*>/gi)
    ).filter((m) => !/rel="[^"]*nofollow/i.test(m[0]));
    if (dofollowExternal.length > 0) {
      console.error(`  ❌ Found ${dofollowExternal.length} dofollow external partner links in HTML`);
      allPassed = false;
    }

    // Verify watch page iframe carries explicit dimensions, eager loading, and clean embed URL,
    // plus Watch Page semantic signals (WebPage mainEntity -> #video, no <article> wrapper)
    if (isVideo) {
      if (/<article[\s>]/i.test(html)) {
        console.error(`  ❌ Watch page still uses <article> wrapper (blog-post signal)`);
        allPassed = false;
      }
      if (!html.includes('"@type":"WebPage"') || !html.includes('"mainEntity":{"@id"')) {
        console.error(`  ❌ Watch page JSON-LD missing WebPage mainEntity -> #video link`);
        allPassed = false;
      } else {
        console.log(`  ✅ Watch page WebPage mainEntity -> #video and non-<article> semantics verified.`);
      }
      const iframeMatch = html.match(/<iframe[^>]*src="([^"]*eporner\.com\/embed\/[^"]*)"[^>]*>/i);
      if (!iframeMatch) {
        console.error(`  ❌ Missing primary Eporner video <iframe> in SSR HTML`);
        allPassed = false;
      } else {
        const iframeTag = iframeMatch[0];
        const iframeSrc = iframeMatch[1];
        if (/\/\/$/.test(iframeSrc)) {
          console.error(`  ❌ Malformed double-slash embed src: ${iframeSrc}`);
          allPassed = false;
        }
        if (
          !/width="1280"/.test(iframeTag) ||
          !/height="720"/.test(iframeTag) ||
          !/loading="eager"/.test(iframeTag) ||
          !/absolute inset-0/.test(iframeTag)
        ) {
          console.error(`  ❌ Video <iframe> missing explicit width/height/loading/absolute positioning attributes`);
          allPassed = false;
        } else {
          console.log(`  ✅ Video <iframe> explicit dimensions, absolute inset-0, eager loading, and clean embed URL verified.`);
        }
      }
    }

    if (!allPassed) {
      throw new Error(`SEO validation failed for ${url}`);
    }

  } catch (error) {
    console.error(`  💥 Failed: ${error}`);
    process.exit(1);
  }
}

async function run() {
  console.log(`🚀 Starting SEO & Metadata Quality Control check against ${BASE_URL}...`);

  // Static routes
  await validateUrl(`${BASE_URL}/`);
  await validateUrl(`${BASE_URL}/categories`);

  // Dynamic Categories (sample 2 + asian word-boundary check)
  const categories = TIER1_CATEGORIES.slice(0, 2);
  if (!categories.some((c) => c.slug === "asian")) {
    categories.push({ slug: "asian" } as (typeof TIER1_CATEGORIES)[number]);
  }
  
  for (const cat of categories) {
    await validateUrl(`${BASE_URL}/category/${cat.slug}`);
  }

  // Dynamic Videos (sample 2)
  let videoIds: string[] = [];
  try {
    const videos = await sql`
      SELECT id FROM "Video"
      WHERE status = 'ACTIVE'
      ORDER BY "addedAt" DESC
      LIMIT 2
    `;
    videoIds = videos.map((v: any) => v.id);
  } catch (err: any) {
    console.log(`  ℹ️ Database direct access unavailable (${err?.message || 'connection failed'}), falling back to sitemap sample...`);
    try {
      const sitemapRes = await fetch(`${BASE_URL}/sitemap/1.xml`);
      if (sitemapRes.ok) {
        const text = await sitemapRes.text();
        const matches = Array.from(text.matchAll(/<loc>[^<]*\/watch\/([^<]+)<\/loc>/g));
        videoIds = matches.slice(0, 2).map((m: any) => m[1]);
      }
    } catch {
      // ignore
    }
  }

  for (const id of videoIds) {
    await validateUrl(`${BASE_URL}/watch/${id}`, true);
  }

  // Verify crawl-trap URLs emit noindex, zero raw Eporner <img> leaks, and consistent DB pagination
  for (const trapPath of ["/?order=top-weekly", "/category/japanese?page=2", "/category/indonesia?page=2"]) {
    const trapUrl = `${BASE_URL}${trapPath}`;
    console.log(`\n🔍 Validating crawl-trap noindex for: ${trapUrl}`);
    const trapRes = await fetch(trapUrl);
    if (!trapRes.ok) {
      console.error(`  ❌ Expected HTTP 200 for ${trapUrl}, got ${trapRes.status}`);
      process.exit(1);
    }
    const trapHtml = await trapRes.text();
    if (!/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(trapHtml)) {
      console.error(`  ❌ Missing noindex meta tag on crawl-trap URL: ${trapUrl}`);
      process.exit(1);
    }
    const rawTrapImgs = Array.from(trapHtml.matchAll(/<img[^>]+src="([^"]+)"/gi))
      .map((m) => m[1])
      .filter((src) => /static-[a-z0-9-]+-cdn\.eporner\.com\/thumbs/i.test(src));
    if (rawTrapImgs.length > 0) {
      console.error(`  ❌ Found ${rawTrapImgs.length} raw Eporner <img> leaks on ${trapPath}`);
      process.exit(1);
    }
    if (trapPath === "/category/indonesia?page=2") {
      const plain = trapHtml.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
      const pageMatch = plain.match(/Page\s+2\s+of\s+(\d+)/i);
      if (!pageMatch || Number(pageMatch[1]) > 10) {
        console.error(`  ❌ Unexpected pagination jump on ${trapPath}: ${pageMatch?.[0] ?? "missing"}`);
        process.exit(1);
      }
      console.log(`  ✅ Confirmed DB-bounded pagination (${pageMatch[0]}) on ${trapPath}.`);
    }
    console.log(`  ✅ Confirmed noindex meta tag and zero raw Eporner <img> leaks on ${trapPath}.`);
  }

  console.log(`\n🔍 Validating robots.txt crawl-trap disallow rules...`);
  const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
  const robotsTxt = await robotsRes.text();
  if (!robotsRes.ok || !robotsTxt.includes("Disallow: /*?order=*")) {
    console.error(`  ❌ robots.txt missing required Disallow: /*?order=* rule`);
    process.exit(1);
  }
  if (robotsTxt.includes("Disallow: /watch?v=*")) {
    console.error(`  ❌ robots.txt must NOT disallow /watch?v=* (blocks 308 legacy redirect consolidation)`);
    process.exit(1);
  }
  console.log(`  ✅ robots.txt crawl-trap disallow rules & legacy 308 allowability verified.`);

  // Verify homepage omits deprecated SearchAction -> /results and bounds DB pagination cleanly
  console.log(`\n🔍 Validating homepage SearchAction removal & DB pagination bounds...`);
  const homeHtml = await (await fetch(`${BASE_URL}/`)).text();
  if (homeHtml.includes("/results?search_query={search_term_string}")) {
    console.error(`  ❌ Homepage still emits deprecated SearchAction pointing to disallowed /results`);
    process.exit(1);
  }
  const homeOorRes = await fetch(`${BASE_URL}/?page=9999`);
  if (homeOorRes.status !== 404) {
    console.error(`  ❌ Expected HTTP 404 for out-of-range /?page=9999, got ${homeOorRes.status}`);
    process.exit(1);
  }
  console.log(`  ✅ Homepage SearchAction absent and out-of-range /?page=9999 returns 404.`);

  // Verify /contact has <h1> and /library stays lightweight (<150 KB, noindex, <h1>)
  console.log(`\n🔍 Validating /contact H1 and /library payload size...`);
  const contactHtml = await (await fetch(`${BASE_URL}/contact`)).text();
  if (!/<h1[\s>]/i.test(contactHtml)) {
    console.error(`  ❌ /contact is missing an <h1> heading`);
    process.exit(1);
  }
  const libraryRes = await fetch(`${BASE_URL}/library`);
  const libraryHtml = await libraryRes.text();
  const libraryKb = Math.round(libraryHtml.length / 1024);
  if (!libraryRes.ok || libraryKb > 150 || !/<h1[\s>]/i.test(libraryHtml)) {
    console.error(`  ❌ /library failed check (status=${libraryRes.status}, size=${libraryKb}KB, hasH1=${/<h1[\s>]/i.test(libraryHtml)})`);
    process.exit(1);
  }
  console.log(`  ✅ /contact <h1> verified and /library payload is lightweight (${libraryKb} KB).`);

  console.log(`\n🎉 All SEO metadata checks passed successfully.`);
  process.exit(0);
}

run();
