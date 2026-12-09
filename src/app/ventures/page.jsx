import { getPageMetadata } from "@/config/site";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import CrossLinksStrip from "@/components/shared/cross-links-strip";
import EmblemImage from "@/components/shared/emblem-image";
import PageHero from "@/components/shared/page-hero";
import SectionContainer from "@/components/shared/section-container";
import {
  FEATURED_VENTURE,
  SECONDARY_VENTURES,
  VENTURES_CROSS_LINKS,
  VENTURES_PAGE,
} from "@/data/ventures";
import { cn } from "@/lib/utils";

export const metadata = getPageMetadata(
  "/ventures",
  "Ventures — Dhruvrajsinh Parmar",
  "PlaytPlus, Nox Official, and Anidhra Farms — three industries connected by one playbook of understanding communities, earning trust, and building systems to grow.",
);

export default function VenturesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main id="top" tabIndex={-1} className="min-w-0 flex-1">
        <PageHero
          breadcrumb={VENTURES_PAGE.breadcrumb}
          eyebrow={VENTURES_PAGE.eyebrow}
          containerClassName="pt-7 pb-section"
          title={
            <>
              {VENTURES_PAGE.titleTop}
              <br />
              <span className="italic text-secondary">
                {VENTURES_PAGE.titleAccent}
              </span>
            </>
          }
          lead={VENTURES_PAGE.lead}
        />

        {/* Ventures Bento Grid */}
        <section className="py-section">
          <SectionContainer>
            <div
              data-reveal="stagger"
              className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch"
            >
              {/* Featured Full-Width Card: PlaytPlus */}
              <Link
                id="playtplus"
                href={FEATURED_VENTURE.href}
                className="md:col-span-2 min-w-0 rounded-xl bg-surface-container-low border border-outline-variant p-5 sm:p-8 flex flex-col gap-8 hover:border-primary/60 transition-colors duration-state-change group"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                    {FEATURED_VENTURE.eyebrow}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-state-change shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-col items-start gap-4">
                  <EmblemImage
                    src={FEATURED_VENTURE.emblem.src}
                    alt={FEATURED_VENTURE.emblem.alt}
                    fallbackText={FEATURED_VENTURE.emblem.fallbackText}
                    size={96}
                    className="size-[4.25rem] rounded-lg sm:size-24"
                    fallbackClassName="bg-surface-container text-primary text-title-md"
                  />
                  <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface">
                    {FEATURED_VENTURE.title}
                  </h2>
                  <p className="font-body text-body-md text-secondary max-w-md text-pretty">
                    {FEATURED_VENTURE.description}
                  </p>
                  <div className="inline-flex items-center gap-2 pt-1">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-primary inline-block"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                      {FEATURED_VENTURE.status}
                    </span>
                  </div>
                </div>

                <div className="pt-5 border-t border-outline-variant grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {FEATURED_VENTURE.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-1">
                      <span className="font-body text-body-sm text-outline">
                        {stat.label}
                      </span>
                      <span
                        className={cn(
                          "font-headline text-headline-sm text-on-surface",
                          stat.tabular && "tabular-nums",
                        )}
                      >
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </Link>

              {/* Secondary Venture Cards */}
              {SECONDARY_VENTURES.map((venture) => {
                const isLight = venture.variant === "light";

                return (
                  <Link
                    key={venture.id}
                    id={venture.id}
                    href={venture.href}
                    className={cn(
                      "h-full min-w-0 rounded-xl border p-5 sm:p-8 flex flex-col justify-between gap-8 transition-colors duration-state-change group",
                      isLight
                        ? "bg-on-primary-container text-on-primary border-primary-container/20 hover:border-primary"
                        : "bg-surface-container-low border-outline-variant hover:border-primary/60",
                    )}
                  >
                    <div className="flex flex-col gap-6">
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={cn(
                            "font-label text-label-xs uppercase tracking-widest",
                            isLight ? "text-primary-container" : "text-outline",
                          )}
                        >
                          {venture.eyebrow}
                        </span>
                        <ArrowUpRight
                          className={cn(
                            "w-4 h-4 transition-all duration-state-change shrink-0",
                            isLight
                              ? "text-on-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              : "text-secondary group-hover:text-primary",
                          )}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="flex flex-col items-start gap-4">
                        <EmblemImage
                          src={venture.emblem.src}
                          alt={venture.emblem.alt}
                          fallbackText={venture.emblem.fallbackText}
                          size={isLight ? 64 : 56}
                          className={cn(
                            "border",
                            isLight
                              ? "w-16 h-16 rounded-full border-primary-container/20"
                              : "w-14 h-14 rounded-md border-outline-variant",
                          )}
                          fallbackClassName={
                            isLight
                              ? "bg-primary-container/15 text-on-primary text-title-md"
                              : "bg-surface-container text-primary text-title-md"
                          }
                        />
                        <h2
                          className={cn(
                            "font-headline text-headline-lg-mobile lg:text-headline-lg",
                            isLight ? "text-on-primary" : "text-on-surface",
                          )}
                        >
                          {venture.title}
                        </h2>
                        <p
                          className={cn(
                            "font-body text-body-md text-pretty",
                            isLight
                              ? "text-primary-container"
                              : "text-secondary",
                          )}
                        >
                          {venture.description}
                        </p>
                        <div className="inline-flex items-center gap-2 pt-1">
                          <span
                            className={cn(
                              "w-1.5 h-1.5 rounded-full inline-block shrink-0",
                              isLight ? "bg-primary-container" : "bg-primary",
                            )}
                            aria-hidden="true"
                          />
                          <span
                            className={cn(
                              "font-label text-label-xs uppercase tracking-widest",
                              isLight
                                ? "text-primary-container"
                                : "text-outline",
                            )}
                          >
                            {venture.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "pt-6 border-t grid grid-cols-2 gap-6",
                        isLight
                          ? "border-primary-container/20"
                          : "border-outline-variant",
                      )}
                    >
                      {venture.stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col gap-1">
                          <span
                            className={cn(
                              "font-body text-body-sm",
                              isLight
                                ? "text-primary-container"
                                : "text-outline",
                            )}
                          >
                            {stat.label}
                          </span>
                          <span
                            className={cn(
                              "font-headline text-headline-sm",
                              isLight ? "text-on-primary" : "text-on-surface",
                              stat.tabular && "tabular-nums",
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

        <CrossLinksStrip id="advisory" items={VENTURES_CROSS_LINKS} />
      </main>

      <Footer />
    </div>
  );
}
