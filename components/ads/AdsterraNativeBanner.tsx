"use client";

import { useEffect, useRef, useState } from "react";

interface AdsterraNativeBannerProps {
  className?: string;
}

export function AdsterraNativeBanner({ className = "" }: AdsterraNativeBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    if (isNearViewport) return;
    if (typeof IntersectionObserver === "undefined" || !containerRef.current) {
      setIsNearViewport(true);
      return;
    }

    // Defer NativeBanner script until approaching viewport so unviewed bottom slots
    // never record 0-click ghost impressions that depress domain-wide Adsterra eCPM.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [isNearViewport]);

  useEffect(() => {
    if (!isNearViewport) return;
    const container = containerRef.current;
    if (!container) return;

    // If the script already exists in this container, skip.
    if (container.querySelector("script")) return;

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.dataset.cfasync = "false";
    script.src = "https://carwheelcn.com/21/d000ca127179faba8842df003480a3a1";

    // Insert script before the target container div (matches official Adsterra snippet order)
    container.insertBefore(script, container.firstChild);

    return () => {
      // Cleanup on unmount
      container.innerHTML = "";
      const targetDiv = document.createElement("div");
      targetDiv.id = "container-d000ca127179faba8842df003480a3a1";
      container.appendChild(targetDiv);
    };
  }, [isNearViewport]);

  return (
    <div className={`w-full overflow-hidden ${className}`} ref={containerRef}>
      <div id="container-d000ca127179faba8842df003480a3a1"></div>
    </div>
  );
}
