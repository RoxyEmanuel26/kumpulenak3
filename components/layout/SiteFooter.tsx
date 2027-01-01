import Link from "next/link";

const FOOTER_CORE_CATEGORIES = [
  { name: "European", slug: "european" },
  { name: "MILF", slug: "milf" },
  { name: "Amateur", slug: "amateur" },
  { name: "Blonde", slug: "blonde" },
  { name: "Brunette", slug: "brunette" },
  { name: "Big Tits", slug: "big-tits" },
  { name: "Big Ass", slug: "big-ass" },
  { name: "POV", slug: "pov" },
  { name: "Anal", slug: "anal" },
  { name: "Creampie", slug: "creampie" },
  { name: "Latina", slug: "latina" },
  { name: "Ebony", slug: "ebony" },
];

const FOOTER_TRENDING_NICHES = [
  { name: "Interracial", slug: "interracial" },
  { name: "Masturbation", slug: "masturbation" },
  { name: "BBW", slug: "bbw" },
  { name: "Cuckold", slug: "cuckold" },
  { name: "Petite", slug: "petite" },
  { name: "Squirt", slug: "squirt" },
  { name: "Cumshot", slug: "cumshot" },
  { name: "BDSM", slug: "bdsm" },
  { name: "Gangbang", slug: "gangbang" },
  { name: "Stepmom", slug: "stepmom" },
];

const FOOTER_LEGAL_LINKS = [
  { label: "About LustHub", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "DMCA Policy", href: "/dmca" },
  { label: "18 U.S.C. 2257 Compliance", href: "/compliance" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

/**
 * Server-rendered sitewide footer visible on BOTH Mobile and Desktop crawls.
 * Resolves the mobile-first crawl blind spot where Desktop Sidebar links were
 * hidden/unmounted on mobile viewports, ensuring Googlebot & Bingbot always
 * discover core EU/US hubs and E-E-A-T legal pages at click-depth 1.
 */
export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-white/[0.07] bg-[#0B0B0B] text-[#A8A8A8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand & Global Positioning */}
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-base font-extrabold tracking-tight text-white font-heading hover:text-[#ff6b93] transition-colors"
            >
              <span>LustHub</span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono uppercase rounded bg-[#f6396c]/15 text-[#ff6b93] border border-[#f6396c]/30">
                18+ HD
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-[#9A9A9A]">
              Free 1080p HD adult streaming curated daily for viewers in the United States,
              Europe, and worldwide. Instant browser playback with zero signup required.
            </p>
            <p className="text-[11px] font-mono text-[#777777]">
              RTA Restricted to Adults · All models 18+
            </p>
          </div>

          {/* Column 2: Top US & European Categories */}
          <nav aria-label="Top US and European categories" className="space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-wider font-mono text-[#f6396c]">
              Top US &amp; European Hubs
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
              {FOOTER_CORE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-[#C8C8C8] hover:text-white hover:underline transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="col-span-2 pt-1">
                <Link
                  href="/categories"
                  className="text-[#ff6b93] hover:text-white font-medium transition-colors"
                >
                  Browse All 34 HD Categories →
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 3: Trending HD Niches */}
          <nav aria-label="Trending HD adult niches" className="space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-wider font-mono text-[#f6396c]">
              Trending HD Niches
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
              {FOOTER_TRENDING_NICHES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-[#C8C8C8] hover:text-white hover:underline transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Trust, Compliance & Partner Sites */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-wider font-mono text-[#f6396c]">
              Trust &amp; Legal
            </h3>
            <ul className="space-y-1.5 text-xs">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#C8C8C8] hover:text-white hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-white/[0.06] space-y-1.5">
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#777777]">
                Partner Network
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                <a
                  href="https://nicevx.com"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-[#9E9E9E] hover:text-white transition-colors"
                >
                  NiceVX
                </a>
                <span className="text-[#555555]">•</span>
                <a
                  href="https://www.missav-j.com"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-[#9E9E9E] hover:text-white transition-colors"
                >
                  MissAV-J
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#777777]">
          <p>© {new Date().getUTCFullYear()} LustHub. Free HD Adult Video Directory.</p>
          <p>Zero registration · Adaptive 1080p streaming · DMCA compliant</p>
        </div>
      </div>
    </footer>
  );
}
