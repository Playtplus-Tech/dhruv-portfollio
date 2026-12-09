import { getPageMetadata } from "@/config/site";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import ChapterArticle from "@/components/sections/chapter-article";
import ChapterNav from "@/components/sections/chapter-nav";
import CrossLinksStrip from "@/components/shared/cross-links-strip";
import PortraitCard from "@/components/shared/portrait-card";
import SectionContainer from "@/components/shared/section-container";
import {
  CHAPTERS,
  JOURNEY_CROSS_LINKS,
  JOURNEY_EDUCATION,
  JOURNEY_HERO,
} from "@/data/chapters";
import { cn } from "@/lib/utils";

export const metadata = getPageMetadata(
  "/journey",
  "Journey — Dhruvrajsinh Parmar",
  "Eight chapters across industrial systems, financial markets, competitive esports, Nox Official, FrontRow mentorship, Anidhra Farms, PlaytPlus, and AI.",
);

export default function JourneyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main id="top" tabIndex={-1} className="flex-1">
        {/* Hero Section */}
        <section className="relative hero-grid-bg border-b border-outline-variant/60">
          <SectionContainer className="pt-7 pb-section flex flex-col gap-10 lg:gap-24">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-label text-label-md"
            >
              <Link
                href="/"
                className="text-outline hover:text-on-surface transition-colors duration-state-change"
              >
                Home
              </Link>
              <span className="text-outline" aria-hidden="true">
                /
              </span>
              <span aria-current="page" className="text-on-surface">
                {JOURNEY_HERO.breadcrumb}
              </span>
            </nav>

            {/* Journey introduction and portrait */}
            <div className="grid w-full items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:gap-24">
              <div className="entry flex min-w-0 flex-col items-start gap-5 lg:gap-7">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  {JOURNEY_HERO.eyebrow}
                </span>
                <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-surface">
                  {JOURNEY_HERO.titleTop}
                  <br />
                  {JOURNEY_HERO.titleStart}
                  <span className="italic text-secondary">
                    {JOURNEY_HERO.titleAccent}
                  </span>
                </h1>
                <p className="font-body text-body-lg text-secondary max-w-prose text-pretty">
                  {JOURNEY_HERO.lead}
                </p>
              </div>

              <div className="entry portrait-entry w-full max-w-[22rem] lg:justify-self-end">
                <PortraitCard portrait={JOURNEY_HERO.portrait} preload />
              </div>
            </div>
          </SectionContainer>
        </section>

        {/* Main Chapters + Sticky Rail */}
        <section className="py-section">
          <SectionContainer>
            <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] xl:gap-14">
              <ChapterNav chapters={CHAPTERS} />

              <div className="min-w-0 flex flex-col gap-14 lg:gap-20">
                {CHAPTERS.map((chapter) => (
                  <ChapterArticle key={chapter.id} chapter={chapter} />
                ))}

                {/* Education & Continued Learning */}
                <section
                  id="education"
                  className="chapter-section flex flex-col gap-8"
                >
                  <div data-reveal="heading" className="flex flex-col gap-3">
                    <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                      {JOURNEY_EDUCATION.eyebrow}
                    </span>
                    <h2
                      tabIndex={-1}
                      className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance"
                    >
                      {JOURNEY_EDUCATION.titleStart}
                      <span className="italic text-secondary">
                        {JOURNEY_EDUCATION.titleAccent}
                      </span>
                    </h2>
                    <p className="font-body text-body-md text-secondary max-w-prose text-pretty">
                      {JOURNEY_EDUCATION.description}
                    </p>
                  </div>

                  <div className="max-w-md rounded-md bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-3">
                    <span className="font-label text-label-xs text-outline tabular-nums">
                      {JOURNEY_EDUCATION.degree.period}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {JOURNEY_EDUCATION.degree.title}
                    </h3>
                    <p className="font-body text-body-sm text-secondary">
                      {JOURNEY_EDUCATION.degree.institution}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {JOURNEY_EDUCATION.degree.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full bg-surface-container border border-outline-variant px-2.5 py-1 font-body text-label-xs text-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* The Skill Evolution */}
                  <div className="pt-8 border-t border-outline-variant/60 flex flex-col gap-4">
                    <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                      THE SKILL EVOLUTION
                    </span>
                    <div className="rounded-md bg-surface-container-low border border-outline-variant grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-px overflow-hidden bg-outline-variant">
                      {JOURNEY_EDUCATION.evolution.map((stage) => (
                        <div
                          key={stage.number}
                          className="min-w-0 bg-surface-container-low p-3 xl:p-4 flex flex-col gap-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                "font-label text-label-xs tabular-nums",
                                stage.isCurrent
                                  ? "text-primary"
                                  : "text-outline",
                              )}
                            >
                              {stage.number}
                            </span>
                            {!stage.isCurrent && (
                              <ArrowRight
                                className="w-3 h-3 text-outline"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <h4
                            className={cn(
                              "font-body text-body-sm",
                              stage.isCurrent
                                ? "text-primary"
                                : "text-on-surface",
                            )}
                          >
                            {stage.title}
                          </h4>
                          <p className="font-body text-label-xs text-outline">
                            {stage.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </SectionContainer>
        </section>

        <CrossLinksStrip items={JOURNEY_CROSS_LINKS} />
      </main>

      <Footer />
    </div>
  );
}
