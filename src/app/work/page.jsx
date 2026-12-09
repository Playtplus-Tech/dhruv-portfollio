import { getPageMetadata } from "@/config/site";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import CrossLinksStrip from "@/components/shared/cross-links-strip";
import LiveBadge from "@/components/shared/live-badge";
import PageHero from "@/components/shared/page-hero";
import SectionContainer from "@/components/shared/section-container";
import {
  ADVISORY_SECTION,
  PRODUCT_SECTION,
  WORK_CROSS_LINKS,
  WORK_PAGE,
} from "@/data/work";

export const metadata = getPageMetadata(
  "/work",
  "Work — Dhruvrajsinh Parmar",
  "Advisory engagements across HealthTech, digital marketing, fashion, pharma, and technology services, plus product and design work inside PlaytPlus.",
);

export default function WorkPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main id="top" tabIndex={-1} className="min-w-0 flex-1">
        <PageHero
          breadcrumb={WORK_PAGE.breadcrumb}
          eyebrow={WORK_PAGE.eyebrow}
          contentClassName="max-w-3xl"
          title={
            <>
              {WORK_PAGE.titleStart}
              <span className="italic text-secondary">
                {WORK_PAGE.titleAccent}
              </span>
            </>
          }
          lead={WORK_PAGE.lead}
        />

        {/* Section A: Helping Other Businesses Grow */}
        <section id="advisory" className="py-section">
          <SectionContainer className="flex flex-col gap-12">
            <div data-reveal="heading" className="editorial-header">
              <div className="flex flex-col gap-4">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  <span className="text-primary">
                    {ADVISORY_SECTION.labelLetter}
                  </span>{" "}
                  {"\u00A0"} {ADVISORY_SECTION.eyebrow}
                </span>
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  {ADVISORY_SECTION.titleStart}
                  <span className="italic text-secondary">
                    {ADVISORY_SECTION.titleAccent}
                  </span>
                </h2>
              </div>
              <div className="min-w-0">
                <p className="font-body text-body-sm text-secondary text-pretty">
                  {ADVISORY_SECTION.summary}
                </p>
              </div>
            </div>

            {/* 3x2 Advisory Grid */}
            <div
              data-reveal="stagger"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-stretch"
            >
              {ADVISORY_SECTION.cards.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="h-full min-w-0 rounded-lg bg-surface-container-low border border-outline-variant p-5 sm:p-6 flex flex-col justify-between gap-8 hover:border-primary/60 transition-colors duration-state-change group"
                >
                  <div className="flex flex-col gap-3">
                    <span className="font-label text-label-xs text-primary uppercase tracking-widest">
                      {card.category}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {card.title}
                    </h3>
                    <p className="font-body text-body-sm text-secondary text-pretty">
                      {card.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between gap-3">
                    <span className="font-body text-body-sm text-outline">
                      {card.role}
                      <span className="mt-1 block text-on-surface group-hover:text-primary">
                        Ask about this work
                      </span>
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-outline card-arrow shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}

              {/* Card 6: More Engagements (Dashed) */}
              <div className="h-full min-w-0 rounded-lg border border-dashed border-outline-variant bg-surface p-5 sm:p-6 flex flex-col justify-center gap-2">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  {ADVISORY_SECTION.moreCard.eyebrow}
                </span>
                <p className="font-body text-body-sm text-outline text-pretty">
                  {ADVISORY_SECTION.moreCard.description}
                </p>
              </div>
            </div>
          </SectionContainer>
        </section>

        {/* Section B: Product & Design Work */}
        <section
          id="product-work"
          className="border-t border-outline-variant/60"
        >
          <SectionContainer className="py-section flex flex-col gap-12">
            <div data-reveal="heading" className="editorial-header">
              <div className="flex flex-col gap-4">
                <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                  <span className="text-primary">
                    {PRODUCT_SECTION.labelLetter}
                  </span>{" "}
                  {"\u00A0"} {PRODUCT_SECTION.eyebrow}
                </span>
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  {PRODUCT_SECTION.titleStart}
                  <span className="italic text-secondary">
                    {PRODUCT_SECTION.titleAccent}
                  </span>
                </h2>
              </div>
              <div className="min-w-0">
                <p className="font-body text-body-sm text-secondary text-pretty">
                  {PRODUCT_SECTION.summary}
                </p>
              </div>
            </div>

            {/* 3-Column Product Grid */}
            <div
              data-reveal="stagger"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-stretch"
            >
              {PRODUCT_SECTION.cards.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="h-full min-w-0 rounded-lg bg-surface-container-low border border-outline-variant p-5 sm:p-6 flex flex-col justify-between gap-8 hover:border-primary/60 transition-colors duration-state-change group"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
                      <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                        {card.category}
                      </span>
                      <LiveBadge label={card.status} />
                    </div>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {card.title}
                    </h3>
                    <p className="font-body text-body-sm text-secondary text-pretty">
                      {card.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between gap-3">
                    <span className="font-body text-body-sm text-outline">
                      {card.role}
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-outline card-arrow shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </SectionContainer>
        </section>

        <CrossLinksStrip items={WORK_CROSS_LINKS} />
      </main>

      <Footer />
    </div>
  );
}
