import { getPageMetadata } from "@/config/site";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import KnowledgeMap from "@/components/sections/knowledge-map";
import SkillsDirectory from "@/components/sections/skills-directory";
import CrossLinksStrip from "@/components/shared/cross-links-strip";
import PageHero from "@/components/shared/page-hero";
import SectionContainer from "@/components/shared/section-container";
import {
  KNOWLEDGE_TRAJECTORIES,
  SKILLS_CROSS_LINKS,
  SKILLS_PAGE,
  SKILL_EVOLUTION,
} from "@/data/skills";
import { cn } from "@/lib/utils";

export const metadata = getPageMetadata(
  "/skills",
  "Skills — Dhruvrajsinh Parmar",
  "Searchable skills directory across product strategy, design, AI and data, business and finance, marketing, leadership, tools, and engineering stacks.",
);

export default function SkillsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main id="top" tabIndex={-1} className="flex-1">
        <PageHero
          breadcrumb={SKILLS_PAGE.breadcrumb}
          eyebrow={SKILLS_PAGE.eyebrow}
          title={
            <>
              {SKILLS_PAGE.titleTop}
              <br />
              <span className="italic text-secondary">
                {SKILLS_PAGE.titleAccent}
              </span>
            </>
          }
          lead={SKILLS_PAGE.lead}
        />

        {/* Interactive Filter & Directory */}
        <SkillsDirectory />

        {/* The Personal Knowledge Map */}
        <section className="border-t border-outline-variant/60">
          <SectionContainer className="py-section flex flex-col gap-8 lg:gap-12">
            <div data-reveal="heading" className="editorial-header">
              <div className="flex flex-col gap-4">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  THE PERSONAL KNOWLEDGE MAP
                </span>
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  Everything I have
                  <br />
                  learned <span className="italic text-primary">connects.</span>
                </h2>
              </div>
              <div className="min-w-0">
                <p className="font-body text-body-sm text-secondary text-pretty">
                  Select an area to see what sparked it, how it developed, which
                  projects used it and how it influenced later work.
                </p>
              </div>
            </div>

            <div data-reveal="panel">
              <KnowledgeMap variant="skills" />
            </div>

            {/* 5 Trajectory Summary Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {KNOWLEDGE_TRAJECTORIES.map((trajectory) => (
                <div
                  key={trajectory.highlight}
                  className="rounded-md bg-surface-container-low border border-outline-variant p-4 font-body text-body-sm text-secondary"
                >
                  {trajectory.steps}
                  <span className="text-primary">{trajectory.highlight}</span>
                </div>
              ))}
            </div>
          </SectionContainer>
        </section>

        {/* Skill Evolution Over Time */}
        <section className="border-t border-outline-variant/60">
          <SectionContainer className="py-16 flex flex-col gap-6">
            <span className="font-label text-label-xs text-outline uppercase tracking-widest">
              SKILL EVOLUTION OVER TIME
            </span>

            <div
              data-reveal="stagger"
              className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 items-stretch"
            >
              {SKILL_EVOLUTION.map((stage) => (
                <div
                  key={stage.number}
                  className={cn(
                    "h-full min-w-0 rounded-md bg-surface-container-low border p-4 flex flex-col gap-2",
                    stage.isCurrent
                      ? "border-primary-container"
                      : "border-outline-variant",
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center justify-between",
                      stage.isCurrent ? "text-primary" : "text-outline",
                    )}
                  >
                    <span className="font-label text-label-xs tabular-nums">
                      {stage.number}
                    </span>
                    {!stage.isCurrent && (
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </div>
                  <h3
                    className={cn(
                      "font-headline text-title-md",
                      stage.isCurrent ? "text-primary" : "text-on-surface",
                    )}
                  >
                    {stage.title}
                  </h3>
                  <p className="font-body text-body-sm text-secondary">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </SectionContainer>
        </section>

        <CrossLinksStrip items={SKILLS_CROSS_LINKS} />
      </main>

      <Footer />
    </div>
  );
}
