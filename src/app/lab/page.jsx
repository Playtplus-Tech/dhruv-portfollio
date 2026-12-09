import { getPageMetadata } from "@/config/site";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import CrossLinksStrip from "@/components/shared/cross-links-strip";
import LiveBadge from "@/components/shared/live-badge";
import PageHero from "@/components/shared/page-hero";
import SectionContainer from "@/components/shared/section-container";
import SkillPill from "@/components/shared/skill-pill";
import {
  EXPERIMENTS_GRID,
  FEATURED_EXPERIMENT,
  LAB_CROSS_LINKS,
  LAB_PAGE,
} from "@/data/lab";
import { cn } from "@/lib/utils";

export const metadata = getPageMetadata(
  "/lab",
  "The Lab — Dhruvrajsinh Parmar",
  "Hands-on experiments across AI coding tools, game modification, IoT home automation, financial markets, and agricultural D2C systems.",
);

export default function LabPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main id="top" tabIndex={-1} className="min-w-0 flex-1">
        <PageHero
          breadcrumb={LAB_PAGE.breadcrumb}
          eyebrow={LAB_PAGE.eyebrow}
          title={
            <>
              {LAB_PAGE.titleStart}
              <span className="italic text-secondary">
                {LAB_PAGE.titleAccent}
              </span>
            </>
          }
          lead={LAB_PAGE.lead}
        />

        {/* Experiments Section */}
        <section className="py-section">
          <SectionContainer className="flex flex-col gap-8">
            {/* Featured Experiment: EXP-01 */}
            <article
              id="meal-planning"
              data-reveal="panel"
              className="rounded-lg bg-surface-container-low border border-outline-variant p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
            >
              {/* Left: Narrative */}
              <div className="lg:col-span-6 min-w-0 flex flex-col items-start gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                    {FEATURED_EXPERIMENT.eyebrow}
                  </span>
                  <LiveBadge label={FEATURED_EXPERIMENT.status} />
                </div>

                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  {FEATURED_EXPERIMENT.title}
                </h2>

                <p className="font-headline italic text-title-md text-secondary -mt-1">
                  {FEATURED_EXPERIMENT.subtitle}
                </p>

                <p className="font-body text-body-md text-secondary text-pretty">
                  {FEATURED_EXPERIMENT.description}
                </p>

                <Link
                  href={FEATURED_EXPERIMENT.link.href}
                  className="pt-2 inline-flex items-center gap-1.5 font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
                >
                  <span>{FEATURED_EXPERIMENT.link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              {/* Right: 5 Process Steps */}
              <div className="lg:col-span-6 min-w-0 flex flex-col gap-3">
                {FEATURED_EXPERIMENT.steps.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-3 flex items-start gap-3"
                  >
                    <span className="font-label text-label-xs text-outline tabular-nums pt-0.5">
                      {step.number}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-body text-body-sm text-on-surface">
                        {step.title}
                      </span>
                      <span className="font-body text-body-sm text-secondary">
                        {step.detail}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* 3-Column Experiments Grid (EXP-02 to EXP-06) */}
            <div
              data-reveal="stagger"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-stretch"
            >
              {EXPERIMENTS_GRID.map((exp) => (
                <Link
                  key={exp.id}
                  href={exp.href}
                  className="h-full min-w-0 rounded-lg bg-surface-container-low border border-outline-variant p-5 sm:p-6 flex flex-col justify-between gap-6 hover:border-primary/60 transition-colors duration-state-change group"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                        {exp.id}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full bg-surface-container border border-outline-variant px-2.5 py-0.5 font-label text-label-xs uppercase",
                          exp.isOngoing
                            ? "text-primary"
                            : "text-on-surface-variant",
                        )}
                      >
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full inline-block",
                            exp.isOngoing ? "bg-primary" : "bg-secondary",
                          )}
                          aria-hidden="true"
                        />
                        <span>{exp.status}</span>
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors duration-state-change">
                      {exp.title}
                    </h3>
                    <p className="font-body text-body-sm text-secondary text-pretty">
                      {exp.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <SkillPill key={tag} label={tag} />
                    ))}
                  </div>
                  {exp.href === "/contact" && (
                    <span className="text-body-sm text-secondary">
                      Ask about this experiment →
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </SectionContainer>
        </section>

        <CrossLinksStrip items={LAB_CROSS_LINKS} />
      </main>

      <Footer />
    </div>
  );
}
