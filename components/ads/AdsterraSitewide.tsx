"use client";

import Script from "next/script";

/**
 * AdsterraSitewide
 *
 * Loads high-eCPM site-wide Adsterra units once per session across all pages:
 *   1. Social Bar (persistent floating creative)
 *   2. Popunder (sitewide so first clicks on `/` and `/category/*` thumbnails fire
 *      instead of being swallowed by cross-origin Eporner iframes on `/watch/*`)
 *
 * Strategy:
 *   - afterInteractive: loads AFTER page hydration to avoid blocking LCP or causing CLS.
 */
export function AdsterraSitewide() {
  return (
    <>
      {/* Adsterra Popunder — loaded strictly once sitewide (frequency-capped in Adsterra dashboard) */}
      <Script
        id="adsterra-popunder"
        src="https://benchform.org/1/9835f2cb11a4b0a607981a859816aa31"
        strategy="afterInteractive"
        data-cfasync="false"
      />

      {/* Adsterra Social Bar — persistent floating unit */}
      <Script
        id="adsterra-social-bar"
        src="https://biomanos.org/14/b843bbc6e1e6cf26552406da09c429c7"
        strategy="afterInteractive"
        data-cfasync="false"
      />
    </>
  );
}
