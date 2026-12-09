import Link from "next/link";
import SectionContainer from "@/components/shared/section-container";
import { cn } from "@/lib/utils";

export default function PageHero({
  breadcrumb,
  eyebrow,
  title,
  lead,
  contentClassName = "max-w-2xl",
  containerClassName = "pt-7 pb-section",
  children,
}) {
  return (
    <section className="relative hero-grid-bg border-b border-outline-variant/60">
      <SectionContainer
        className={cn("flex flex-col gap-10 sm:gap-16", containerClassName)}
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-label text-label-md"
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
            {breadcrumb}
          </span>
        </nav>

        {/* Hero Copy */}
        <div
          className={cn(
            "entry flex min-w-0 flex-col items-start gap-4 sm:gap-6",
            contentClassName,
          )}
        >
          <span className="font-label text-label-xs text-outline uppercase tracking-widest">
            {eyebrow}
          </span>

          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-surface">
            {title}
          </h1>

          <p className="font-body text-body-lg text-secondary max-w-prose text-pretty">
            {lead}
          </p>

          {children}
        </div>
      </SectionContainer>
    </section>
  );
}
