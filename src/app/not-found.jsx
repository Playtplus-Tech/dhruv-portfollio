import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SectionContainer from "@/components/shared/section-container";

export default function NotFound() {
  return (
    <main
      id="top"
      tabIndex={-1}
      className="min-h-screen flex items-center justify-center bg-surface text-on-surface hero-grid-bg"
    >
      <SectionContainer
        width="reading"
        className="flex flex-col items-start gap-6 py-section"
      >
        <span className="font-label text-label-xs text-primary uppercase tracking-widest">
          404 · PAGE NOT FOUND
        </span>
        <h1 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface">
          This chapter does not exist<span className="text-primary">.</span>
        </h1>
        <p className="font-body text-body-lg text-secondary max-w-prose">
          The page you are looking for may have moved or does not exist. Return
          to the main portfolio to explore the full journey.
        </p>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2 font-body text-label-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-opacity duration-state-change"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
      </SectionContainer>
    </main>
  );
}
