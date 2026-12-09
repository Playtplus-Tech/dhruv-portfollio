"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function SectionMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.12) continue;
          observer.unobserve(entry.target);
          if (
            entry.boundingClientRect.top < 0 ||
            entry.target.matches(":focus-within")
          ) {
            continue;
          }
          entry.target.dataset.revealed = "true";
        }
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.12 },
    );

    for (const section of document.querySelectorAll(
      "[data-reveal]:not([data-revealed])",
    )) {
      if (section.getBoundingClientRect().top >= window.innerHeight - 24) {
        observer.observe(section);
      }
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
