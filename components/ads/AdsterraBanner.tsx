"use client";

import { useEffect, useRef, useState } from "react";

interface AdsterraBannerProps {
  adKey: string;
  width: number;
  height: number;
  className?: string;
  scriptSrc?: string;
  format?: "js" | "iframe";
  eager?: boolean;
}

// Per-unit overrides for Adsterra anti-adblock endpoints (all active display banners)
const AD_UNIT_OVERRIDES: Record<string, { scriptSrc: string; format: "js" | "iframe" }> = {
  "3f7aeb74bde61edc8e369b2303797899": {
    scriptSrc: "https://carwheelcn.com/22/3f7aeb74bde61edc8e369b2303797899",
    format: "iframe",
  },
  "1657e4fb76c1445cfbb411b5b0a859ee": {
    scriptSrc: "https://biomanos.org/22/1657e4fb76c1445cfbb411b5b0a859ee",
    format: "iframe",
  },
  "361158242f9f7ba4b97dddf961d303d6": {
    scriptSrc: "https://biomanos.org/22/361158242f9f7ba4b97dddf961d303d6",
    format: "iframe",
  },
};

// Serialize `format: "iframe"` banner injections so multiple banners on the same page
// (e.g. top 728x90 / 320x50 + bottom 300x250) never clobber global `window.atOptions`
// before the previous banner's external script finishes loading and reading it.
let iframeBannerQueue: Promise<void> = Promise.resolve();

export function AdsterraBanner({
  adKey,
  width,
  height,
  className = "",
  scriptSrc,
  format,
  eager = false,
}: AdsterraBannerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(eager);

  const override = AD_UNIT_OVERRIDES[adKey];
  const resolvedSrc = scriptSrc ?? override?.scriptSrc ?? `https://glamournakedemployee.com/${adKey}/invoke.js`;
  const resolvedFormat = format ?? override?.format ?? "js";

  useEffect(() => {
    // Viewport-based responsive check to avoid race conditions.
    const isMd = window.matchMedia("(min-width: 768px)").matches;
    const isLg = window.matchMedia("(min-width: 1024px)").matches;

    // Detect which breakpoint this banner uses for its show/hide logic
    const isDesktopOnlyLg = className.includes("hidden lg:flex") || (className.includes("lg:flex") && className.includes("hidden"));
    const isDesktopOnlyMd = !isDesktopOnlyLg && (className.includes("hidden md:flex") || (className.includes("md:flex") && className.includes("hidden")));
    const isMobileOnlyLg = className.includes("lg:hidden");
    const isMobileOnlyMd = !isMobileOnlyLg && className.includes("md:hidden");

    if (isDesktopOnlyLg && !isLg) return;
    if (isDesktopOnlyMd && !isMd) return;
    if (isMobileOnlyLg && isLg) return;
    if (isMobileOnlyMd && isMd) return;

    setShouldRender(true);
  }, [className]);

  useEffect(() => {
    if (!shouldRender || isNearViewport) return;
    if (typeof IntersectionObserver === "undefined" || !wrapperRef.current) {
      setIsNearViewport(true);
      return;
    }

    // Only load & count banner impressions when the slot approaches the visible viewport
    // so below-the-fold mobile slots never fire 0-viewability ghost impressions that tank eCPM.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, [shouldRender, isNearViewport]);

  useEffect(() => {
    if (!shouldRender || !isNearViewport || !containerRef.current) return;

    const container = containerRef.current;

    // Check if scripts are already injected to prevent duplicates
    if (container.firstChild) return;

    if (resolvedFormat === "iframe") {
      let cancelled = false;

      const run = () =>
        new Promise<void>((resolve) => {
          if (cancelled || !container.isConnected || container.firstChild) {
            resolve();
            return;
          }

          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            window.clearTimeout(timeoutId);
            resolve();
          };
          const timeoutId = window.setTimeout(finish, 4000);

          const confScript = document.createElement("script");
          confScript.type = "text/javascript";
          confScript.dataset.cfasync = "false";
          // Exact official Adsterra iframe-format banner config (atOptions)
          confScript.text = `
            window.atOptions = {
              'key' : '${adKey}',
              'format' : 'iframe',
              'height' : ${height},
              'width' : ${width},
              'params' : {}
            };
          `;

          const invokeScript = document.createElement("script");
          invokeScript.type = "text/javascript";
          invokeScript.dataset.cfasync = "false";
          invokeScript.src = resolvedSrc;
          invokeScript.onload = () => window.setTimeout(finish, 0);
          invokeScript.onerror = finish;

          container.appendChild(confScript);
          container.appendChild(invokeScript);
        });

      iframeBannerQueue = iframeBannerQueue.then(run, run);

      return () => {
        cancelled = true;
      };
    }

    const confScript = document.createElement("script");
    confScript.type = "text/javascript";
    confScript.dataset.cfasync = "false";
    // Async multi-banner config for legacy invoke.js display banners
    confScript.text = `
      if (typeof window.atAsyncOptions !== 'object') window.atAsyncOptions = [];
      window.atAsyncOptions.push({
        'key' : '${adKey}',
        'format' : 'js',
        'async' : true,
        'container' : 'atContainer-${adKey}',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      });
    `;

    const invokeScript = document.createElement("script");
    invokeScript.type = "text/javascript";
    invokeScript.dataset.cfasync = "false";
    invokeScript.async = true;
    invokeScript.src = resolvedSrc;

    container.appendChild(confScript);
    container.appendChild(invokeScript);
  }, [shouldRender, isNearViewport, adKey, height, width, resolvedSrc, resolvedFormat]);

  return (
    <div
      ref={wrapperRef}
      className={`w-full max-w-full items-center justify-center overflow-hidden ${className}`}
      style={{ minHeight: height }}
      aria-hidden="true"
    >
      {shouldRender ? (
        <div
          id={`atContainer-${adKey}`}
          ref={containerRef}
          style={{ width, maxWidth: "100%", height, overflow: "hidden" }}
        />
      ) : (
        <div style={{ width, maxWidth: "100%", height }} />
      )}
    </div>
  );
}
