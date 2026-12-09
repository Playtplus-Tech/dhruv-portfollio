import { getPageMetadata } from "@/config/site";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import CrossLinksStrip from "@/components/shared/cross-links-strip";
import PageHero from "@/components/shared/page-hero";
import SectionContainer from "@/components/shared/section-container";
import {
  EXPLORING_TOPICS,
  NEXT_ITEMS,
  NOW_CROSS_LINKS,
  NOW_ITEMS,
  NOW_PAGE,
} from "@/data/now";

export const metadata = getPageMetadata(
  "/now",
  "Now — Dhruvrajsinh Parmar",
  "Current priorities, active explorations in AI and connected systems, and next milestones for PlaytPlus and Anidhra Farms.",
);

export default function NowPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main id="top" tabIndex={-1} className="min-w-0 flex-1">
        <PageHero
          breadcrumb={NOW_PAGE.breadcrumb}
          eyebrow={NOW_PAGE.eyebrow}
          title={
            <>
              {NOW_PAGE.titleTop}
              <br />
              {NOW_PAGE.titleStart}
              <span className="italic text-secondary">
                {NOW_PAGE.titleAccent}
              </span>
            </>
          }
          lead={NOW_PAGE.lead}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-low border border-outline-variant px-3.5 py-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary inline-block"
              aria-hidden="true"
            />
            <span className="font-label text-label-xs text-secondary tabular-nums">
              {NOW_PAGE.lastUpdated}
            </span>
          </div>
        </PageHero>

        {/* Now 4x2 Grid */}
        <section className="py-section">
          <SectionContainer className="flex flex-col gap-8">
            <h2
              data-reveal="heading"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
            >
              Now
            </h2>

            <div
              data-reveal="stagger"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
            >
              {NOW_ITEMS.map((item) =>
                item.href ? (
                  <Link
                    key={item.number}
                    href={item.href}
                    className="h-full min-w-0 rounded-lg bg-surface-container-low border border-outline-variant p-5 flex flex-col justify-between gap-6 hover:border-primary/60 transition-colors duration-state-change group"
                  >
                    <div className="flex flex-col gap-2.5">
                      <span className="font-label text-label-xs text-outline tabular-nums">
                        {item.number}
                      </span>
                      <h3 className="font-body text-body-sm text-on-surface">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-sm text-secondary text-pretty">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-outline group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-state-change"
                      aria-hidden="true"
                    />
                  </Link>
                ) : (
                  <article
                    key={item.number}
                    className="h-full min-w-0 rounded-lg bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-2.5"
                  >
                    <span className="font-label text-label-xs text-outline tabular-nums">
                      {item.number}
                    </span>
                    <h3 className="font-body text-body-sm text-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-secondary text-pretty">
                      {item.description}
                    </p>
                  </article>
                ),
              )}
            </div>
          </SectionContainer>
        </section>

        {/* Exploring Section */}
        <section className="border-t border-outline-variant/60">
          <SectionContainer className="py-section grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <h2
                data-reveal="heading"
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
              >
                Exploring
              </h2>
            </div>
            <div className="lg:col-span-8 flex flex-wrap gap-2.5">
              {EXPLORING_TOPICS.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-surface-container-low border border-outline-variant px-4 py-1.5 font-body text-body-sm text-on-surface-variant"
                >
                  {topic}
                </span>
              ))}
            </div>
          </SectionContainer>
        </section>

        {/* Next Section */}
        <section className="border-t border-outline-variant/60">
          <SectionContainer className="py-16 flex flex-col gap-8">
            <h2
              data-reveal="heading"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
            >
              Next
            </h2>

            <div className="border-t border-outline-variant/80 divide-y divide-outline-variant/80 border-b">
              {NEXT_ITEMS.map((item) => (
                <div
                  key={item.number}
                  className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2 py-5 sm:grid-cols-[3rem_minmax(0,4fr)_minmax(0,5fr)] sm:gap-x-5"
                >
                  <span className="font-label text-label-xs text-outline tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="font-headline text-title-md text-on-surface">
                    {item.title}
                  </h3>
                  <p className="col-start-2 font-body text-body-sm text-secondary text-pretty sm:col-start-auto">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </SectionContainer>
        </section>

        <CrossLinksStrip items={NOW_CROSS_LINKS} />
      </main>

      <Footer />
    </div>
  );
}
