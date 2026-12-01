"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Home, Compass, LayoutGrid, Flame, PlaySquare } from "lucide-react";

export function BottomNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Trending", href: "/?order=top-weekly", icon: Compass },
    { label: "Categories", href: "/categories", icon: LayoutGrid },
    { label: "Popular", href: "/?order=most-popular", icon: Flame },
    { label: "Library", href: "/library", icon: PlaySquare },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" && !searchParams.get("order");
    }
    if (href.includes("?")) {
      const [hrefPath, hrefQuery] = href.split("?");
      return pathname === hrefPath && searchParams.toString().includes(hrefQuery);
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 h-[calc(3.5rem+env(safe-area-inset-bottom))] pb-[env(safe-area-inset-bottom)] bg-[#0F0F0F]/95 border-t border-white/5 backdrop-blur-md flex items-center justify-around md:hidden px-2 shadow-[0_-8px_24px_rgba(0,0,0,0.4)]">
      {navItems.map((item) => {
        const active = isActive(item.href);
        const isNoFollow =
          item.href.startsWith("/results") ||
          item.href.startsWith("/library") ||
          item.href.includes("?order=");
        return (
          <Link
            key={item.label}
            href={item.href}
            rel={isNoFollow ? "nofollow" : undefined}
            className={`flex flex-col items-center justify-center flex-grow py-1.5 transition-all duration-200 cursor-pointer group relative ${
              active 
                ? "text-[#f6396c] font-semibold" 
                : "text-[#9A9A9A] hover:text-white"
            }`}
          >
            {active && (
              <span className="absolute top-0 w-6 h-0.5 rounded-full bg-[#f6396c]" aria-hidden="true" />
            )}
            <item.icon className="h-5 w-5 transition-transform duration-200 group-active:scale-90" />
            <span className="text-[10px] font-medium tracking-tight mt-0.5 transition-colors duration-200">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
