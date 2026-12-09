"use client";

import { useMemo } from "react";
import { CHAPTER_EXTRA_LINK } from "@/data/chapters";
import { useActiveChapter } from "@/hooks/use-active-chapter";
import { cn } from "@/lib/utils";

function jumpToChapter(event) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const hash = event.currentTarget.hash;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;

  // Land at the requested anchor even if a previous jump is in progress.
  event.preventDefault();
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);
  target.scrollIntoView({ block: "start", behavior: "instant" });
  target.querySelector("h2")?.focus({ preventScroll: true });
}

export default function ChapterNav({ chapters }) {
  const sectionIds = useMemo(
    () => [...chapters.map((chapter) => chapter.id), CHAPTER_EXTRA_LINK.id],
    [chapters],
  );
  const activeId = useActiveChapter(sectionIds, chapters[0]?.id);
  const isEducationActive = activeId === CHAPTER_EXTRA_LINK.id;

  return (
    <aside className="min-w-0 lg:sticky lg:top-(--sticky-offset) lg:max-h-[calc(100dvh-var(--sticky-offset)-1rem)] lg:overflow-y-auto lg:p-1">
      <p className="mb-3 font-label text-label-xs uppercase tracking-widest text-outline lg:sr-only">
        Jump to chapter
      </p>
      <nav
        aria-label="Chapters"
        className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:flex lg:flex-col lg:border-l lg:border-outline-variant lg:pl-3"
      >
        {chapters.map((chapter) => {
          const isActive = activeId === chapter.id;

          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              onClick={jumpToChapter}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "flex min-h-11 min-w-0 items-center gap-2 rounded-md px-2 lg:min-h-9 font-body text-body-sm transition-colors duration-state-change ",
                isActive
                  ? "bg-surface-container-low text-on-surface hover:text-primary"
                  : "text-outline hover:text-on-surface",
              )}
            >
              <span
                className={cn(
                  "font-label tabular-nums transition-colors duration-state-change",
                  isActive ? "text-primary" : undefined,
                )}
              >
                {chapter.number}
              </span>
              <span>{chapter.navLabel}</span>
            </a>
          );
        })}

        <a
          href={CHAPTER_EXTRA_LINK.href}
          onClick={jumpToChapter}
          aria-current={isEducationActive ? "location" : undefined}
          className={cn(
            "flex min-h-11 min-w-0 items-center gap-2 rounded-md px-2 lg:min-h-9 font-body text-body-sm transition-colors duration-state-change ",
            isEducationActive
              ? "bg-surface-container-low text-on-surface"
              : "text-outline hover:text-on-surface",
          )}
        >
          <span
            className={cn(
              "font-label",
              isEducationActive ? "text-primary" : undefined,
            )}
          >
            {CHAPTER_EXTRA_LINK.symbol}
          </span>
          <span>{CHAPTER_EXTRA_LINK.label}</span>
        </a>
      </nav>
    </aside>
  );
}
