"use client";

import { useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import ActionLink from "@/components/shared/action-link";
import SectionContainer from "@/components/shared/section-container";
import {
  SKILL_AREAS,
  SKILL_CLASSIFICATIONS,
  SKILL_LEGEND_ITEMS,
} from "@/data/skills";
import { cn } from "@/lib/utils";

const DEFAULT_FILTERS = { query: "", area: "all", classification: "all" };
const CLASSIFICATION = Object.fromEntries(
  SKILL_CLASSIFICATIONS.map((item) => [item.id, item]),
);
const SKILL_EVIDENCE = {
  "Product strategy": "/journey#chapter-07",
  Figma: "/journey#chapter-07",
  "Financial modelling": "/now",
  "Community-led growth": "/journey#chapter-04",
  "AI coding agents & prototyping": "/lab",
  "Recommendation system strategy": "/journey#chapter-08",
};

function matchesFilters(skill, area, filters) {
  if (filters.area !== "all" && filters.area !== area.id) return false;
  if (
    filters.classification !== "all" &&
    filters.classification !== skill.classification
  )
    return false;
  const keywords = [
    skill.name,
    area.title,
    CLASSIFICATION[skill.classification].label,
  ]
    .join(" ")
    .toLowerCase();
  return filters.query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((word) => keywords.includes(word));
}

function SkillDetail({ skill }) {
  const classification = CLASSIFICATION[skill.classification];
  const evidenceHref = SKILL_EVIDENCE[skill.name];
  return (
    <div className="detail-entry flex flex-col items-start gap-2">
      <span className="font-label text-label-xs uppercase tracking-wider text-outline">
        {skill.areaTitle}
      </span>
      <h3 className="font-headline text-headline-sm text-on-surface">
        {skill.name}
      </h3>
      <p
        className={cn(
          "font-label text-label-xs uppercase",
          classification.textClass,
        )}
      >
        {classification.label}
      </p>
      <p className="font-body text-body-sm text-secondary">
        {classification.description}
      </p>
      {evidenceHref && (
        <ActionLink
          href={evidenceHref}
          label="See it in practice"
          icon="arrow"
        />
      )}
    </div>
  );
}

function Legend() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="font-label text-label-xs uppercase tracking-widest text-outline">
          How to read this map
        </p>
        <h3 className="mt-2 font-headline text-headline-sm text-on-surface">
          Select any skill to see the story behind it.
        </h3>
      </div>
      <dl className="flex flex-col gap-3">
        {SKILL_LEGEND_ITEMS.map((item) => (
          <div key={item.label}>
            <dt
              className={cn(
                "font-label text-label-xs uppercase",
                item.colorClass,
              )}
            >
              {item.label}
            </dt>
            <dd className="font-body text-body-sm text-secondary">
              {item.description}
            </dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-outline-variant/60 pt-3 font-body text-body-sm text-outline">
        Each skill shows how I work with it — what I do myself, what I direct,
        and what my teams build.
      </p>
    </div>
  );
}

export default function SkillsDirectory() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const search = useRef(null);

  const filteredAreas = useMemo(
    () =>
      SKILL_AREAS.map((area) => ({
        ...area,
        skills: area.skills.filter((skill) =>
          matchesFilters(skill, area, filters),
        ),
      })).filter((area) => area.skills.length),
    [filters],
  );
  const count = filteredAreas.reduce(
    (sum, area) => sum + area.skills.length,
    0,
  );

  function updateFilters(next) {
    setFilters(next);
    if (
      selectedSkill &&
      !matchesFilters(
        selectedSkill,
        { id: selectedSkill.areaId, title: selectedSkill.areaTitle },
        next,
      )
    ) {
      setSelectedSkill(null);
    }
  }

  function reset() {
    setFilters(DEFAULT_FILTERS);
    setSelectedSkill(null);
    search.current?.focus();
  }

  return (
    <SectionContainer className="flex flex-col gap-8 py-section">
      <div className="flex min-w-0 flex-col gap-3 rounded-lg border border-outline-variant/60 p-3 sm:p-4">
        <div className="flex min-w-0 flex-col items-stretch gap-3 md:flex-row md:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-outline"
              aria-hidden="true"
            />
            <input
              id="skill-search"
              ref={search}
              type="search"
              value={filters.query}
              onChange={(event) =>
                updateFilters({ ...filters, query: event.target.value })
              }
              placeholder="Search skills or tools…"
              aria-label="Search skills or tools"
              className="min-h-11 w-full rounded-full border border-control-outline bg-surface-container-low py-2 pr-4 pl-10 font-body text-body-sm text-on-surface placeholder:text-outline"
            />
          </div>
          <div className="flex min-w-0 items-center gap-3">
            <label
              htmlFor="area-filter"
              className="shrink-0 font-label text-label-xs uppercase tracking-widest text-outline"
            >
              Area
            </label>
            <select
              id="area-filter"
              value={filters.area}
              onChange={(event) =>
                updateFilters({ ...filters, area: event.target.value })
              }
              className="min-h-11 min-w-0 flex-1 rounded-full border border-control-outline bg-surface-container-low px-3 py-2 font-body text-body-sm text-on-surface md:w-52"
            >
              <option value="all">All areas</option>
              {SKILL_AREAS.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          role="group"
          aria-label="Skill classification"
          className="flex flex-wrap items-center gap-2"
        >
          {SKILL_CLASSIFICATIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filters.classification === item.id}
              onClick={() =>
                updateFilters({ ...filters, classification: item.id })
              }
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-outline-variant px-3 py-1.5 font-body text-body-sm text-secondary transition-colors duration-state-change hover:text-on-surface aria-pressed:border-primary/60 aria-pressed:bg-primary-container aria-pressed:text-on-primary-container lg:min-h-9"
            >
              {item.dotClass && (
                <span
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    item.dotClass,
                  )}
                  aria-hidden="true"
                />
              )}
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="sr-only">
        {count} matching skills.
        {selectedSkill && " Selected: " + selectedSkill.name + "."}
      </p>
      <details className="rounded-md border border-outline-variant bg-surface-container-low p-4 lg:hidden">
        <summary className="cursor-pointer font-body text-body-sm text-on-surface">
          Skill classifications
        </summary>
        <div className="pt-4">
          <Legend />
        </div>
      </details>

      <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-10">
        <div id="skills-directory" className="flex min-w-0 flex-col gap-10">
          {filteredAreas.map((area) => (
            <section key={area.id} className="flex min-w-0 flex-col gap-3">
              <div className="flex items-baseline justify-between gap-4 border-b border-outline-variant/60 pb-2">
                <h2 className="font-headline text-headline-sm text-on-surface">
                  {area.title}
                </h2>
                <span className="font-label text-label-xs text-outline tabular-nums">
                  {area.skills.length}
                </span>
              </div>
              <p className="font-body text-body-sm text-secondary">
                {area.description}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {area.skills.map((skill) => {
                  const isSelected =
                    selectedSkill?.name === skill.name &&
                    selectedSkill.areaId === area.id;
                  const classification = CLASSIFICATION[skill.classification];
                  return (
                    <div key={skill.name} className="flex min-w-0 flex-col">
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedSkill(
                            isSelected
                              ? null
                              : {
                                  ...skill,
                                  areaId: area.id,
                                  areaTitle: area.title,
                                },
                          )
                        }
                        className="skill-card flex min-h-14 w-full min-w-0 flex-1 flex-col items-start gap-1 rounded-md border border-outline-variant bg-surface-container-low p-3 text-left transition-colors duration-state-change hover:border-primary/60 aria-pressed:border-primary/80"
                      >
                        <span className="font-body text-body-sm text-on-surface">
                          {skill.name}
                        </span>
                        <span
                          className={cn(
                            "font-label text-label-xs uppercase",
                            classification.textClass,
                          )}
                        >
                          {classification.badgeText}
                        </span>
                      </button>
                      {isSelected && (
                        <div className="mt-2 rounded-md border border-outline-variant bg-surface-container-low p-4 lg:hidden">
                          <SkillDetail
                            key={area.id + skill.name}
                            skill={selectedSkill}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
          {!count && (
            <div className="flex flex-col items-start gap-3 rounded-md border border-outline-variant bg-surface-container-low p-6">
              <p className="font-headline text-title-md text-on-surface">
                No matching skills found.
              </p>
              <p className="font-body text-body-sm text-secondary">
                Try clearing the search query or switching the area or
                classification filter.
              </p>
              <button
                type="button"
                onClick={reset}
                className="min-h-11 rounded-full border border-outline-variant bg-surface-container px-4 text-body-sm text-on-surface hover:border-primary/60"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        <aside
          id="skill-detail-panel"
          className="hidden min-w-0 rounded-lg border border-outline-variant bg-surface-container-low p-6 lg:sticky lg:top-(--sticky-offset) lg:block lg:max-h-[calc(100dvh-var(--sticky-offset)-1rem)] lg:overflow-y-auto"
        >
          {selectedSkill ? (
            <SkillDetail
              key={selectedSkill.areaId + selectedSkill.name}
              skill={selectedSkill}
            />
          ) : (
            <Legend />
          )}
        </aside>
      </div>
    </SectionContainer>
  );
}
