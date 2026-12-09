"use client";

import { useEffect, useState } from "react";

export function useActiveChapter(sectionIds, initialId = "chapter-01") {
  const [activeId, setActiveId] = useState(initialId);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return;

    let frame = 0;
    function update() {
      frame = 0;
      const root = document.documentElement;
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const readingLine = offset + Math.min(100, window.innerHeight * 0.15);
      const last = sections.at(-1);
      const atBottom =
        Math.ceil(window.scrollY + window.innerHeight) >= root.scrollHeight;
      const current = sections.findLast(
        (section) => section.getBoundingClientRect().top <= readingLine,
      );
      setActiveId(atBottom ? last.id : (current?.id ?? initialId));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [sectionIds, initialId]);

  return activeId;
}
