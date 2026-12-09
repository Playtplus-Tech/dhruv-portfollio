import { getPageMetadata } from "@/config/site";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import CrossLinksStrip from "@/components/shared/cross-links-strip";
import PageHero from "@/components/shared/page-hero";
import SectionContainer from "@/components/shared/section-container";
import {
  WRITING_CROSS_LINKS,
  WRITING_PAGE,
  WRITING_SERIES,
  WRITING_TOPICS,
} from "@/data/writing";

export const metadata = getPageMetadata(
  "/writing",
  "Writing — Dhruvrajsinh Parmar",
  "Essays and notes on building PlaytPlus, competitive esports, agriculture and D2C, product leadership, and lifelong learning.",
);

export default function WritingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main id="top" tabIndex={-1} className="min-w-0 flex-1">
        <PageHero
          breadcrumb={WRITING_PAGE.breadcrumb}
          eyebrow={WRITING_PAGE.eyebrow}
          title={
            <>
              {WRITING_PAGE.titleStart}
              <span className="italic text-secondary">
                {WRITING_PAGE.titleAccent}
              </span>
            </>
          }
          lead={WRITING_PAGE.lead}
        />

        {/* Series Articles List */}
        <section className="py-section">
          <SectionContainer className="flex flex-col gap-6">
            <span className="font-label text-label-xs text-outline uppercase tracking-widest">
              {WRITING_SERIES.eyebrow}
            </span>

            <div
              data-reveal="stagger"
              className="border-t border-outline-variant/80 divide-y divide-outline-variant/80 border-b"
            >
              {WRITING_SERIES.articles.map((article) => (
                <Link
                  key={article.id}
                  id={article.id}
                  href={article.href}
                  className="grid min-w-0 items-start gap-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,4fr)_minmax(0,1.4fr)] md:gap-5 group"
                >
                  <span className="font-label text-label-xs text-outline tabular-nums">
                    {article.readTime}
                  </span>
                  <div className="min-w-0 flex flex-col gap-1.5">
                    <h2 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors duration-state-change">
                      {article.title}
                    </h2>
                    <p className="font-body text-body-sm text-secondary text-pretty">
                      {article.description}
                    </p>
                  </div>
                  <span className="md:text-right font-label text-label-xs text-outline">
                    {article.category}
                    <span className="mt-1 block text-secondary">
                      Related Journey chapter →
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </SectionContainer>
        </section>

        {/* What I Write About Section */}
        <section className="border-t border-outline-variant/60">
          <SectionContainer className="py-section flex flex-col gap-6">
            <span className="font-label text-label-xs text-outline uppercase tracking-widest">
              {WRITING_TOPICS.eyebrow}
            </span>

            <div
              data-reveal="panel"
              className="rounded-md border border-outline-variant overflow-hidden bg-surface-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px"
            >
              {WRITING_TOPICS.topics.map((topic) => (
                <div
                  key={topic.title}
                  className="bg-surface-container-low p-5 flex flex-col gap-2"
                >
                  <h3 className="font-body text-body-sm text-on-surface">
                    {topic.title}
                  </h3>
                  <p className="font-body text-body-sm text-secondary text-pretty">
                    {topic.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={WRITING_TOPICS.cta.href}
                className="inline-flex items-center gap-1.5 font-body text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change"
              >
                <span>{WRITING_TOPICS.cta.label}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </SectionContainer>
        </section>

        <CrossLinksStrip items={WRITING_CROSS_LINKS} />
      </main>

      <Footer />
    </div>
  );
}
