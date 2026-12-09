"use client";

import { useState } from "react";
import ActionLink from "@/components/shared/action-link";
import SectionContainer from "@/components/shared/section-container";
import { HOME_STEPPER_CHAPTERS } from "@/data/home";
import { cn } from "@/lib/utils";

export default function HomeJourneyStepper() {
  const [activeId, setActiveId] = useState("07");

  const activeChapter =
    HOME_STEPPER_CHAPTERS.find((chapter) => chapter.id === activeId) ||
    HOME_STEPPER_CHAPTERS[6];

  return (
    <section
      id="journey"
      className="border-b border-outline-variant/60 bg-surface-container-low/30"
    >
      <SectionContainer className="py-section flex flex-col gap-8 lg:gap-12">
        <div data-reveal="heading" className="editorial-header">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-xs text-outline uppercase tracking-widest">
              <span className="text-primary">02</span> MY JOURNEY IN ONE VIEW
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface">
              Eight chapters.{" "}
              <span className="italic text-secondary">
                One connected story.
              </span>
            </h2>
          </div>
          <div className="min-w-0">
            <p className="font-body text-body-md text-secondary max-w-sm text-pretty">
              Each phase built a skill the next one needed. Select a chapter to
              see what prompted it, what it taught me and what I carried
              forward.
            </p>
          </div>
        </div>

        {/* Horizontal Stepper */}
        <div className="relative">
          <div
            className="hidden lg:block absolute top-4 left-4 right-[12.5%] h-px bg-outline-variant"
            aria-hidden="true"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 relative">
            {HOME_STEPPER_CHAPTERS.map((chapter) => {
              const isActive = chapter.id === activeChapter.id;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="chapter-detail-card"
                  onClick={() => setActiveId(chapter.id)}
                  className="chapter-step flex min-h-11 min-w-0 flex-col items-start gap-2.5 text-left group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                >
                  <span
                    className={cn(
                      "size-8 rounded-full flex items-center justify-center font-label text-label-xs transition-colors",
                      isActive
                        ? "bg-primary text-on-primary font-medium"
                        : "border border-outline-variant bg-surface text-outline group-hover:border-primary",
                    )}
                  >
                    {chapter.id}
                  </span>
                  <span
                    className={cn(
                      "font-body text-body-sm transition-colors",
                      isActive
                        ? "text-on-surface font-medium"
                        : "text-outline group-hover:text-on-surface",
                    )}
                  >
                    {chapter.navLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Chapter Card */}
        <div
          id="chapter-detail-card"
          data-reveal="panel"
          aria-live="polite"
          className="rounded-lg border border-outline-variant bg-surface-container-low p-5 sm:p-7"
        >
          <div
            key={activeId}
            className="detail-entry grid items-start gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:min-h-54"
          >
            <div className="min-w-0 flex flex-col gap-4">
              <span
                id="chapter-eyebrow"
                className="font-label text-label-xs text-outline uppercase tracking-widest tabular-nums"
              >
                {activeChapter.eyebrow}
              </span>
              <h3
                id="chapter-title"
                className="font-headline text-headline-lg text-on-surface"
              >
                {activeChapter.title}
              </h3>
              <p
                id="chapter-subtitle"
                className="font-headline italic text-title-md text-secondary -mt-2"
              >
                {activeChapter.subtitle}
              </p>
              <p
                id="chapter-copy"
                className="font-body text-body-md text-secondary max-w-prose text-pretty"
              >
                {activeChapter.copy}
              </p>
              <ActionLink
                href={"/journey#chapter-" + activeId}
                label="Read the full chapter"
                icon="arrow"
                className="self-start"
              />
            </div>
            <div className="min-w-0 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  HIGHLIGHTS
                </span>
                <ul
                  id="chapter-highlights"
                  className="flex flex-col gap-1.5 font-body text-body-sm text-secondary"
                >
                  {activeChapter.highlights.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  SKILLS BUILT
                </span>
                <div id="chapter-skills" className="flex flex-wrap gap-1.5">
                  {activeChapter.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full bg-surface-container border border-outline-variant px-2.5 py-1 font-body text-label-xs text-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
