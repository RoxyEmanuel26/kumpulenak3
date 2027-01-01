#!/usr/bin/env node
/**
 * scripts/internal-link-graph.mjs
 *
 * Audits internal links across LustHub's Next.js App Router pages, components,
 * and data-backed Tier-1 category hubs (/category/[slug]).
 *
 * Usage:
 *   SITE=https://www.lusthub.web.id node scripts/internal-link-graph.mjs > seo/internal-link-graph.before.json
 *   SITE=https://www.lusthub.web.id node scripts/internal-link-graph.mjs > seo/internal-link-graph.json
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, sep } from "node:path";

const ROOTS = ["app", "components", "lib"];
const EXT = /\.[jt]sx?$/;
// Chrome files whose links appear on every page (nav, footer, sidebar, layouts).
// Counted as sitewide (inNavOrFooter), NOT as contextual in-body inbound links.
const CHROME = /(layout\.[jt]sx?$|(nav|header|footer|sidebar|topbar|pagewrapper)[^/]*\.[jt]sx?$)/i;
const MONEY = /^\/(categories|category\/[a-z0-9-]+)$/;
const SITE = (process.env.SITE ?? "https://www.lusthub.web.id").replace(/\/+$/, "");

const walk = (dir, out = []) => {
  let names;
  try {
    names = readdirSync(dir);
  } catch {
    return out;
  }
  for (const n of names) {
    if (n === "node_modules" || n.startsWith(".")) continue;
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (EXT.test(n)) out.push(p);
  }
  return out;
};

const norm = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

function routeOf(file) {
  const f = file.split(sep).join("/");
  const m = f.match(/^app\/(?:(.*)\/)?page\.[jt]sx?$/);
  if (!m) return null;
  const r = (m[1] ?? "").replace(/\([^)]*\)\/?/g, "");
  if (r.includes("[")) return null;
  return norm("/" + r);
}

// Parse Tier-1 category slugs & their `related` arrays from lib/category-config.ts
function parseCategoryConfig() {
  const configPath = join("lib", "category-config.ts");
  const src = readFileSync(configPath, "utf8");
  const categories = [];
  const blockRegex = /slug:\s*"([^"]+)"[\s\S]*?related:\s*\[([^\]]*)\]/g;
  let m;
  while ((m = blockRegex.exec(src)) !== null) {
    const slug = m[1];
    const related = [...m[2].matchAll(/"([^"]+)"/g)].map((r) => r[1]);
    categories.push({ slug, related });
  }
  return categories;
}

const categories = parseCategoryConfig();
const categorySlugSet = new Set(categories.map((c) => c.slug));

const pages = new Map();
const inbound = new Map();
const sitewide = new Set();

const addInbound = (target, source) => {
  if (!target || target === source) return;
  if (!inbound.has(target)) inbound.set(target, new Set());
  inbound.get(target).add(source);
};

// Register static file-backed pages & scan explicit hrefs
for (const file of [...new Set(ROOTS.flatMap((r) => walk(r)))]) {
  const f = file.split(sep).join("/");
  let text = readFileSync(file, "utf8");
  if (SITE) text = text.split(SITE).join("");

  const links = new Set();
  for (const re of [/href=\{?\s*["'`](\/[^"'`#?\s]*)/g]) {
    for (const m of text.matchAll(re)) {
      if (!m[1].includes("${")) links.add(norm(m[1]));
    }
  }

  if (CHROME.test(f)) {
    // Also detect data-driven footer/nav loops over TIER1_CATEGORIES
    if (/SiteFooter\.tsx$/i.test(f) && /\/category\/\$\{/.test(text)) {
      for (const c of categories) {
        if (text.includes(`"${c.slug}"`) || text.includes(`'${c.slug}'`)) {
          sitewide.add(`/category/${c.slug}`);
        }
      }
    }
    for (const l of links) sitewide.add(l);
    continue;
  }

  const route = routeOf(f);
  if (!route) continue;
  pages.set(route, f);
  for (const l of links) addInbound(l, route);
}

// Register data-backed /category/[slug] money pages
for (const c of categories) {
  pages.set(`/category/${c.slug}`, "app/(user)/category/[slug]/page.tsx");
}

// Contextual links generated programmatically by real SSR templates:
// 1. Homepage `/` renders all TIER1_CATEGORIES in its topic strip + editorial table
const homeSrc = readFileSync(join("app", "(user)", "page.tsx"), "utf8");
if (homeSrc.includes("TIER1_CATEGORIES") && homeSrc.includes("/category/${")) {
  for (const c of categories) {
    addInbound(`/category/${c.slug}`, "/");
  }
}

// 2. `/categories` renders all TIER1_CATEGORIES via CategoriesClient + editorial table
const catsSrc = readFileSync(join("app", "(user)", "categories", "page.tsx"), "utf8");
const catsClientSrc = readFileSync(join("app", "(user)", "categories", "CategoriesClient.tsx"), "utf8");
if (catsSrc.includes("TIER1_CATEGORIES") || catsClientSrc.includes("/category/${slug}")) {
  for (const c of categories) {
    addInbound(`/category/${c.slug}`, "/categories");
  }
}

// 3. `/category/[slug]` renders contextual related category links (`cat.related`) + `/categories`
const catPageSrc = readFileSync(join("app", "(user)", "category", "[slug]", "page.tsx"), "utf8");
const hasEditorialLateralLinks =
  catPageSrc.includes("relatedCats") && catPageSrc.includes("/category/${");
for (const c of categories) {
  const sourceRoute = `/category/${c.slug}`;
  addInbound("/categories", sourceRoute);
  addInbound("/", sourceRoute);
  if (hasEditorialLateralLinks) {
    for (const rel of c.related) {
      if (categorySlugSet.has(rel)) {
        addInbound(`/category/${rel}`, sourceRoute);
      }
    }
  }
}

// 4. `/watch/[id]` reverse internal linking (WatchPageClient contextual editorial anchors)
const watchClientSrc = readFileSync(join("components", "video", "WatchPageClient.tsx"), "utf8");
const hasWatchContextualBodyLinks =
  watchClientSrc.includes("contextualCategorySentence") ||
  watchClientSrc.includes("About This Video") && watchClientSrc.includes("anchorVariants");
if (hasWatchContextualBodyLinks) {
  for (const c of categories) {
    addInbound(`/category/${c.slug}`, "/watch/[id] (contextual-body)");
  }
  addInbound("/categories", "/watch/[id] (contextual-body)");
}

// Check if sitewide SSR footer exists (Mobile + Desktop visible)
const layoutSrc = readFileSync(join("app", "(user)", "layout.tsx"), "utf8");
const pageWrapperSrc = readFileSync(join("components", "layout", "PageWrapper.tsx"), "utf8");
const hasMobileSsrFooter =
  layoutSrc.includes("SiteFooter") || pageWrapperSrc.includes("SiteFooter");

const rows = [...pages]
  .map(([route, file]) => ({
    route,
    file,
    contextualInbound: inbound.get(route)?.size ?? 0,
    linkedFrom: [...(inbound.get(route) ?? [])].sort(),
    inNavOrFooter: sitewide.has(route),
    money: MONEY.test(route),
  }))
  .sort((a, b) => a.contextualInbound - b.contextualInbound || a.route.localeCompare(b.route));

const moneyRows = rows.filter((r) => r.money);
const orphanMoneyPages = moneyRows
  .filter((r) => r.contextualInbound < 3)
  .map((r) => r.route);
const underlinkedMoneyPages = moneyRows
  .filter((r) => r.contextualInbound >= 3 && r.contextualInbound < 6)
  .map((r) => r.route);

console.log(
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      site: SITE,
      totalTrackedRoutes: rows.length,
      totalMoneyPages: moneyRows.length,
      hasMobileSsrFooter,
      hasWatchContextualBodyLinks,
      orphanMoneyPages,
      underlinkedMoneyPages,
      pages: rows,
    },
    null,
    2
  )
);
