"use client";

import { useId, useState } from "react";
import SectionContainer from "@/components/shared/section-container";
import { EVIDENCE_METRICS } from "@/data/home";

function EvidenceCard({ metric }) {
  const detailsId = useId();
  const [open, setOpen] = useState(false);

  return (
    <article className="relative flex min-w-0 flex-col items-start rounded-lg border border-outline-variant bg-surface-container-low p-5 transition-colors duration-state-change hover:border-primary/60 focus-within:border-primary">
      <span className="font-label text-label-xs uppercase tracking-widest text-primary">
        {metric.eyebrow}
      </span>
      <h3 className="mt-3 font-headline text-headline-lg font-bold text-primary tabular-nums">
        {metric.value}
      </h3>
      <p className="mt-1 font-body text-body-sm text-on-surface">
        {metric.label}
      </p>
      <p className="mt-1 font-label text-label-xs text-outline">
        {metric.period}
      </p>
      <div
        id={detailsId}
        data-open={open}
        aria-hidden={!open}
        className="disclosure"
      >
        <div className="min-h-0 overflow-hidden">
          <p className="pt-3 font-body text-body-sm text-secondary">
            {metric.context}
          </p>
        </div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        aria-label={"Context for " + metric.label}
        onClick={() => setOpen(!open)}
        className="mt-auto min-h-11 cursor-pointer pt-2 text-left font-label text-label-xs text-outline after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-primary"
      >
        <span aria-hidden="true">{open ? "− Context" : "+ Context"}</span>
      </button>
    </article>
  );
}

export default function EvidenceSection() {
  return (
    <section className="border-b border-outline-variant/60">
      <SectionContainer className="flex flex-col gap-8 py-section lg:gap-12">
        <div data-reveal="heading" className="editorial-header">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-xs uppercase tracking-widest text-outline">
              <span className="text-primary">01</span> THE NUMBERS BEHIND THE
              JOURNEY
            </span>
            <h2 className="font-headline text-display-md-mobile text-on-surface lg:text-display-md">
              Evidence,{" "}
              <span className="italic text-secondary">not adjectives.</span>
            </h2>
          </div>
          <p className="max-w-sm font-body text-body-md text-secondary text-pretty">
            The milestones behind the story. Open any card for the context.
          </p>
        </div>
        <div
          data-reveal="stagger"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {EVIDENCE_METRICS.map((metric) => (
            <EvidenceCard key={metric.label} metric={metric} />
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
