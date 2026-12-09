import Link from "next/link";
import { getPageMetadata, getStructuredData, siteConfig } from "@/config/site";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import EvidenceSection from "@/components/sections/evidence-section";
import Hero from "@/components/sections/hero";
import HomeJourneyStepper from "@/components/sections/home-journey-stepper";
import KnowledgeMap from "@/components/sections/knowledge-map";
import ActionLink from "@/components/shared/action-link";
import LiveBadge from "@/components/shared/live-badge";
import EmblemImage from "@/components/shared/emblem-image";
import SectionContainer from "@/components/shared/section-container";
import {
  CREDENTIALS_TICKER,
  HOME_CONTACT_TOPICS,
  HOME_LAB_FEATURED,
  HOME_LEARNING_ITEMS,
  HOME_NOW_ITEMS,
  HOME_SELECTED_WORK,
  HOME_SKILLS_DEPTH,
  HOME_VENTURES,
} from "@/data/home";
import { WRITING_SERIES } from "@/data/writing";
import { cn } from "@/lib/utils";

export const metadata = getPageMetadata("/");

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main id="top" tabIndex={-1} className="flex-1">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getStructuredData()).replace(/</g, "\\u003c"),
          }}
        />
        {/* Hero */}
        <Hero />

        {/* Credentials Ticker Strip */}
        <section className="border-b border-outline-variant/60 bg-surface">
          <SectionContainer className="py-4 flex flex-wrap items-center gap-x-4 gap-y-2 xl:justify-between font-label text-label-xs text-outline uppercase tracking-wide">
            {CREDENTIALS_TICKER.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 xl:pr-3 xl:not-last:border-r xl:not-last:border-outline-variant"
              >
                <span
                  className={cn(
                    "w-1 h-1 rounded-full inline-block",
                    item.isGold ? "bg-primary" : "bg-outline",
                  )}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </span>
            ))}
          </SectionContainer>
        </section>

        {/* 01 Evidence, not adjectives */}
        <EvidenceSection />

        {/* 02 Eight chapters. One connected story. */}
        <HomeJourneyStepper />

        {/* 03 Ventures */}
        <section id="ventures" className="border-b border-outline-variant/60">
          <SectionContainer className="py-section flex flex-col gap-8">
            <div data-reveal="heading" className="editorial-header">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-xs uppercase tracking-widest text-outline">
                  <span className="text-primary">03</span> VENTURES
                </span>
                <h2 className="font-headline text-display-md-mobile text-on-surface lg:text-display-md">
                  PlaytPlus,{" "}
                  <span className="italic text-secondary">
                    and the ventures that led to it.
                  </span>
                </h2>
              </div>
              <div className="flex flex-col items-start gap-4">
                <p className="max-w-sm font-body text-body-md text-secondary text-pretty">
                  {HOME_VENTURES.featured.description}
                </p>
                <ActionLink
                  href="/ventures"
                  label="All ventures"
                  icon="arrow"
                  variant="outline"
                />
              </div>
            </div>

            {/* Featured PlaytPlus Card */}
            <Link
              href={HOME_VENTURES.featured.href + "#playtplus"}
              className="rounded-xl bg-surface-container-low border border-outline-variant p-5 sm:p-8 flex flex-col gap-8 hover:border-primary/60 transition-colors duration-state-change group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col items-start gap-4">
                  <span className="font-label text-label-xs uppercase tracking-widest text-outline">
                    {HOME_VENTURES.featured.eyebrow}
                  </span>
                  <EmblemImage
                    src={HOME_VENTURES.featured.logoSrc}
                    alt={HOME_VENTURES.featured.logoAlt}
                    fallbackText={HOME_VENTURES.featured.fallbackText}
                    size={96}
                    className="size-[4.25rem] rounded-lg sm:size-24"
                    fallbackClassName="bg-surface-container text-primary text-title-md"
                  />
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-headline-lg text-on-surface group-hover:text-primary transition-colors duration-state-change">
                      {HOME_VENTURES.featured.title}
                    </h3>
                    <p className="font-body text-body-md text-secondary max-w-2xl text-pretty">
                      {HOME_VENTURES.featured.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="card-arrow size-4 shrink-0 text-outline"
                  aria-hidden="true"
                />
              </div>

              <div className="pt-6 border-t border-outline-variant/60 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {HOME_VENTURES.featured.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span className="font-label text-label-xs text-outline">
                      {stat.label}
                    </span>
                    <span className="font-headline text-title-md text-on-surface tabular-nums">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </Link>

            {/* 2-Column Secondary Ventures */}
            <div
              data-reveal="stagger"
              className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch"
            >
              {HOME_VENTURES.secondary.map((venture) => {
                const isLight = venture.variant === "light";

                return (
                  <Link
                    key={venture.id}
                    href={
                      venture.href +
                      (isLight ? "#anidhra-farms" : "#nox-official")
                    }
                    className={cn(
                      "h-full min-w-0 rounded-xl border p-5 sm:p-8 flex flex-col justify-between gap-8 transition-colors duration-state-change group",
                      isLight
                        ? "bg-cream text-surface border-outline-variant hover:border-primary"
                        : "bg-surface-container-low border-outline-variant hover:border-primary/60",
                    )}
                  >
                    <div className="flex flex-col gap-5">
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={cn(
                            "font-label text-label-xs uppercase tracking-widest",
                            isLight ? "text-surface-variant" : "text-outline",
                          )}
                        >
                          {venture.eyebrow}
                        </span>
                        <ArrowUpRight
                          className={cn(
                            "w-4 h-4 transition-colors duration-state-change shrink-0",
                            isLight
                              ? "text-surface-variant group-hover:text-surface"
                              : "text-outline group-hover:text-primary",
                          )}
                          aria-hidden="true"
                        />
                      </div>

                      <EmblemImage
                        src={venture.logoSrc}
                        alt={venture.logoAlt}
                        fallbackText={venture.fallbackText}
                        size={48}
                        className={cn(
                          "w-12 h-12 border",
                          isLight
                            ? "rounded-full border-outline"
                            : "rounded-md border-outline-variant",
                        )}
                        fallbackClassName={
                          isLight
                            ? "bg-surface-variant/10 text-surface text-title-md"
                            : "bg-surface-container text-primary text-title-md"
                        }
                      />

                      <div className="flex flex-col gap-2">
                        <h3
                          className={cn(
                            "font-headline text-headline-lg",
                            isLight ? "text-surface" : "text-on-surface",
                          )}
                        >
                          {venture.title}
                        </h3>
                        <p
                          className={cn(
                            "font-body text-body-md text-pretty",
                            isLight ? "text-surface-variant" : "text-secondary",
                          )}
                        >
                          {venture.description}
                        </p>
                      </div>

                      <div
                        className={cn(
                          "inline-flex items-center gap-2 font-label text-label-xs uppercase tracking-widest",
                          isLight ? "text-surface-variant" : "text-outline",
                        )}
                      >
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full inline-block",
                            isLight ? "bg-surface-variant" : "bg-primary",
                          )}
                          aria-hidden="true"
                        />
                        <span>{venture.status}</span>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "pt-5 border-t grid grid-cols-2 gap-4",
                        isLight
                          ? "border-outline/30"
                          : "border-outline-variant/60",
                      )}
                    >
                      {venture.stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col gap-1">
                          <span
                            className={cn(
                              "font-label text-label-xs",
                              isLight ? "text-surface-variant" : "text-outline",
                            )}
                          >
                            {stat.label}
                          </span>
                          <span
                            className={cn(
                              "font-headline text-title-md tabular-nums",
                              isLight ? "text-surface" : "text-on-surface",
                            )}
                          >
                            {stat.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          </SectionContainer>
        </section>

        {/* 04 Selected Work */}
        <section
          id="selected-work"
          className="border-b border-outline-variant/60"
        >
          <SectionContainer className="py-section flex flex-col gap-9 lg:gap-14">
            <div data-reveal="heading" className="editorial-header">
              <div className="flex flex-col gap-4">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  <span className="text-primary">04</span> SELECTED WORK
                </span>
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface">
                  Helping businesses
                  <br className="hidden xl:block" /> grow —{" "}
                  <span className="italic text-secondary">
                    mine and others&apos;.
                  </span>
                </h2>
              </div>
              <div className="flex flex-col items-start gap-4">
                <p className="font-body text-body-lg text-secondary max-w-sm text-pretty">
                  Product design inside PlaytPlus, and strategy, finance and
                  growth work for founders in HealthTech, marketing, fashion and
                  pharma.
                </p>
                <ActionLink
                  href="/work"
                  label="See more work"
                  icon="arrow"
                  variant="outline"
                />
              </div>
            </div>

            <div
              data-reveal="stagger"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            >
              {HOME_SELECTED_WORK.map((item) => (
                <Link
                  key={item.title}
                  href={
                    item.href + (item.isLive ? "#product-work" : "#advisory")
                  }
                  className="flex h-full min-w-0 flex-col justify-between gap-8 rounded-lg border border-outline-variant bg-surface-container-low p-5 sm:p-6 transition-colors duration-state-change hover:border-primary/60 group"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
                      <span className="font-label text-label-xs uppercase tracking-widest text-primary">
                        {item.eyebrow}
                      </span>
                      {item.isLive && <LiveBadge />}
                    </div>
                    <h3 className="font-headline text-[clamp(1.375rem,2.5vw,2rem)] leading-[1.12] font-bold text-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-secondary text-pretty">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-body text-body-sm text-outline">
                      {item.role}
                    </span>
                    <ArrowRight
                      className="card-arrow size-4 shrink-0 text-outline"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </SectionContainer>
        </section>

        {/* 05 What I Know */}
        <section className="border-b border-outline-variant/60">
          <SectionContainer className="py-section flex flex-col gap-12">
            <div data-reveal="heading" className="editorial-header">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  05 {"\u00A0"} WHAT I KNOW
                </span>
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  Everything I have learned{" "}
                  <span className="italic text-primary">connects.</span>
                </h2>
              </div>
              <div className="min-w-0">
                <p className="font-body text-body-md text-secondary max-w-sm text-pretty">
                  Esports taught marketing. A mango farm taught retention.
                  Markets taught risk. Select any area to see where it came from
                  and where it led.
                </p>
              </div>
            </div>

            <div data-reveal="panel">
              <KnowledgeMap />
            </div>

            {/* Skills, By Depth */}
            <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 flex flex-col items-start gap-4">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  SKILLS, BY DEPTH
                </span>
                <p className="font-body text-body-sm text-secondary max-w-xs text-pretty">
                  Every skill is marked as strategic expertise, hands-on,
                  working knowledge, team-led or currently learning.
                </p>
                <Link
                  href="/skills"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low border border-outline-variant text-on-surface px-5 py-2 font-body text-label-md hover:border-primary/60 transition-colors duration-state-change shrink-0"
                >
                  <span>Explore all skills</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-secondary"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HOME_SKILLS_DEPTH.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-3 flex items-center flex-wrap justify-between gap-2"
                  >
                    <span className="min-w-0 font-body text-body-sm text-on-surface">
                      {skill.name}
                    </span>
                    <span className="font-label text-label-xs text-outline uppercase tracking-wider">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SectionContainer>
        </section>

        {/* 06 What I Am Learning */}
        <section className="border-b border-outline-variant/60">
          <SectionContainer className="py-section flex flex-col gap-12">
            <div data-reveal="heading" className="editorial-header">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  06 {"\u00A0"} WHAT I AM LEARNING
                </span>
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  The next chapter is
                  <br />
                  <span className="italic text-secondary">
                    being written now.
                  </span>
                </h2>
              </div>
              <div className="min-w-0">
                <p className="font-body text-body-md text-secondary max-w-sm text-pretty">
                  Current learning, each tied to a real project or experiment.
                </p>
              </div>
            </div>

            <div
              data-reveal="stagger"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HOME_LEARNING_ITEMS.map((item) => (
                  <Link
                    key={item.title}
                    href="/lab"
                    className="rounded-md bg-surface-container-low border border-outline-variant p-4 flex items-center justify-between gap-3 hover:border-primary/60 transition-colors duration-state-change group"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-body text-body-sm text-on-surface">
                        {item.title}
                      </span>
                      <span className="font-label text-label-xs text-outline">
                        {item.context}
                      </span>
                    </div>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-outline group-hover:text-primary transition-colors duration-state-change shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>

              {/* Right: Featured Lab Experiment Card */}
              <Link
                href={HOME_LAB_FEATURED.href + "#meal-planning"}
                className="lg:col-span-5 rounded-lg bg-surface-container-low border border-outline-variant p-6 lg:p-8 flex flex-col justify-between gap-8 hover:border-primary/60 transition-colors duration-state-change group"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                      {HOME_LAB_FEATURED.eyebrow}
                    </span>
                    <LiveBadge label={HOME_LAB_FEATURED.status} />
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="font-headline text-headline-lg text-on-surface">
                      {HOME_LAB_FEATURED.title}
                    </h3>
                    <p className="font-body text-body-sm text-secondary text-pretty">
                      {HOME_LAB_FEATURED.description}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-2 pt-2 font-body text-body-sm text-outline">
                    {HOME_LAB_FEATURED.steps.map((step) => (
                      <li
                        key={step.label}
                        className={cn(
                          "flex items-center gap-2.5",
                          step.isFinal && "text-on-surface",
                        )}
                      >
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full inline-block",
                            step.isFinal ? "bg-primary" : "bg-outline",
                          )}
                          aria-hidden="true"
                        />
                        <span>{step.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="inline-flex items-center gap-1.5 font-body text-label-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
                  <span>{HOME_LAB_FEATURED.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </SectionContainer>
        </section>

        {/* 07 Current Focus */}
        <section className="border-b border-outline-variant/60">
          <SectionContainer className="py-section flex flex-col gap-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  07 {"\u00A0"} CURRENT FOCUS · UPDATED OCTOBER 2026
                </span>
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface">
                  Now,{" "}
                  <span className="italic text-secondary">
                    and what&apos;s next.
                  </span>
                </h2>
              </div>

              <Link
                href="/now"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low border border-outline-variant text-on-surface px-5 py-2 font-body text-label-md hover:border-primary/60 transition-colors duration-state-change shrink-0"
              >
                <span>The full Now page</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-secondary"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div
              data-reveal="stagger"
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
            >
              <div className="lg:col-span-8 rounded-lg bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-6">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  NOW
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  {HOME_NOW_ITEMS.map((item, idx) => (
                    <div
                      key={item.title}
                      className={cn(
                        "flex flex-col gap-1.5",
                        idx < 4 && "pb-4 border-b border-outline-variant/60",
                      )}
                    >
                      <h3 className="font-body text-body-sm text-on-surface">
                        {item.title}
                      </h3>
                      <p className="font-body text-label-xs text-secondary text-pretty">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div id="recognition" className="lg:col-span-4 rounded-lg bg-surface-container-low border border-outline-variant p-6 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-5">
                  <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                    RECOGNITION
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-body text-body-sm text-on-surface">
                      PlaytPlus in SiliconIndia&apos;s &quot;Startup of the
                      Year&quot; issue
                    </h3>
                    <span className="font-label text-label-xs text-outline">
                      SiliconIndia
                    </span>
                  </div>
                </div>
                <Link
                  href="/now"
                  className="inline-flex items-center gap-1.5 font-body text-label-xs text-secondary hover:text-primary transition-colors duration-state-change"
                >
                  <span>Current priorities</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Founder Essays Strip */}
            <div className="rounded-lg bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  FOUNDER ESSAYS
                </span>
                <Link
                  href="/writing"
                  className="inline-flex items-center gap-1.5 font-body text-label-xs text-secondary hover:text-primary transition-colors duration-state-change"
                >
                  <span>All writing</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {WRITING_SERIES.articles.map((essay) => (
                  <Link
                    key={essay.id}
                    href={"/writing#" + essay.id}
                    className="flex flex-col gap-1.5 group"
                  >
                    <h3 className="font-body text-body-sm text-on-surface group-hover:text-primary transition-colors duration-state-change">
                      {essay.title}
                    </h3>
                    <span className="font-label text-label-xs text-outline tabular-nums">
                      {essay.readTime}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </SectionContainer>
        </section>

        {/* 08 Contact CTA */}
        <section className="border-b border-outline-variant/60">
          <SectionContainer className="py-section grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              data-reveal="heading"
              className="lg:col-span-6 flex flex-col items-start gap-6"
            >
              <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                08 {"\u00A0"} CONTACT
              </span>
              <h2 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-surface text-balance">
                Let&apos;s build something
                <br />
                <span className="italic text-primary">meaningful.</span>
              </h2>
              <p className="font-body text-body-md text-secondary max-w-prose text-pretty">
                I enjoy conversations with people building ambitious products,
                exploring new technologies, rethinking how businesses grow, or
                approaching familiar industries differently.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2 font-body text-label-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-opacity duration-state-change shrink-0"
                >
                  <span>Start a conversation</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>

                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low border border-outline-variant text-on-surface px-5 py-2 font-body text-label-md hover:border-primary/60 transition-colors duration-state-change shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-secondary"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HOME_CONTACT_TOPICS.map((topic) => (
                <Link
                  key={topic}
                  href="/contact"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-3 font-body text-label-xs text-secondary hover:border-primary/60 hover:text-on-surface transition-colors duration-state-change"
                >
                  {topic}
                </Link>
              ))}
            </div>
          </SectionContainer>
        </section>
      </main>

      <Footer />
    </div>
  );
}
