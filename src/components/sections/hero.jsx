import Link from "next/link";
import ActionLink from "@/components/shared/action-link";
import PortraitCard from "@/components/shared/portrait-card";
import SectionContainer from "@/components/shared/section-container";
import StatusChip from "@/components/shared/status-chip";
import { HOME_HERO, HOME_VENTURES } from "@/data/home";

export default function Hero() {
  const {
    status,
    firstName,
    lastName,
    roleStrip,
    statementLines,
    statementAccent,
    leadCopy,
    actions,
    investorLinks,
    portrait,
  } = HOME_HERO;

  return (
    <section className="hero-grid-bg border-b border-outline-variant/60">
      <SectionContainer className="grid items-start gap-10 py-[clamp(2.75rem,6vw,5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:gap-24">
        <div className="home-hero-copy flex min-w-0 flex-col items-start gap-5 lg:gap-7">
          <div className="entry">
            <StatusChip {...status} emblem={HOME_VENTURES.featured} />
          </div>

          <h1 className="entry home-title font-body text-on-surface">
            <span className="block">{firstName}</span>
            {lastName}
            <span className="text-primary">.</span>
          </h1>

          <ul
            aria-label="Roles"
            className="entry flex flex-wrap gap-x-3 gap-y-1 font-label text-[clamp(.65rem,1vw,.875rem)] uppercase tracking-[.13em] text-secondary"
          >
            {roleStrip.map((role, index) => (
              <li key={role} className="inline-flex items-center gap-3">
                {index > 0 && <span aria-hidden="true">·</span>}
                {role}
              </li>
            ))}
          </ul>

          <p className="entry home-statement font-headline text-on-surface lg:mt-3">
            {statementLines[0]} <br className="hidden sm:block" />
            {statementLines[1]}
            <span className="block italic text-primary">{statementAccent}</span>
          </p>

          <p className="entry max-w-[39rem] font-body text-body-lg text-secondary text-pretty">
            {leadCopy}
          </p>

          <div className="entry flex flex-wrap items-center gap-x-3 gap-y-2 lg:mt-2">
            <ActionLink {...actions.primary} icon="arrow" variant="pill" />
            <ActionLink {...actions.secondary} icon="arrow" variant="outline" />
            <ActionLink
              {...actions.tertiary}
              icon="arrow"
              className="min-h-11 px-2 lg:px-4"
            />
          </div>

          <div className="entry flex flex-wrap items-center gap-x-5 gap-y-2 font-label text-label-xs uppercase tracking-widest">
            <span className="text-outline">For investors</span>
            {investorLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-primary hover:text-on-surface transition-colors duration-state-change"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="entry portrait-entry w-full max-w-[22rem] justify-self-start lg:justify-self-end">
          <PortraitCard portrait={portrait} preload />
        </div>
      </SectionContainer>
    </section>
  );
}
