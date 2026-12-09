import ActionLink from "@/components/shared/action-link";
import SectionContainer from "@/components/shared/section-container";
import { siteConfig } from "@/config/site";
import { FOOTER_COLUMNS, FOOTER_CONTENT } from "@/data/navigation";

function FooterLinkColumn({ links }) {
  return (
    <ul className="flex flex-col gap-2 font-body text-body-sm text-secondary">
      {links.map((link) => (
        <li key={link.label}>
          <ActionLink
            href={link.href}
            label={link.label}
            icon={link.icon || "none"}
            variant="footer"
            isExternal={Boolean(link.isExternal)}
          />
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-outline-variant/60">
      <SectionContainer className="pt-section pb-10 sm:pb-16 flex flex-col gap-9 sm:gap-12">
        <div>
          <h2
            data-reveal="heading"
            className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance"
          >
            {FOOTER_CONTENT.closingHeadlineTop}
            <br />
            <span className="italic text-primary">
              {FOOTER_CONTENT.closingHeadlineAccent}
            </span>
          </h2>
        </div>

        <hr className="border-outline-variant" />

        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div className="min-w-0 flex flex-col gap-4">
            <span className="font-headline text-headline-sm text-on-surface">
              {siteConfig.brandMark}
              <span className="text-primary">.</span>
            </span>
            <p className="font-body text-body-sm text-secondary max-w-xs text-pretty">
              {FOOTER_CONTENT.tagline}
            </p>
          </div>

          <div className="min-w-0 flex flex-col gap-3">
            <h3 className="font-label text-label-xs text-outline uppercase tracking-widest">
              EXPLORE
            </h3>
            <FooterLinkColumn links={FOOTER_COLUMNS.explore} />
          </div>

          <div className="min-w-0 flex flex-col gap-3">
            <h3 className="font-label text-label-xs text-outline uppercase tracking-widest">
              MORE
            </h3>
            <FooterLinkColumn links={FOOTER_COLUMNS.more} />
          </div>

          <div className="min-w-0 flex flex-col gap-3">
            <h3 className="font-label text-label-xs text-outline uppercase tracking-widest">
              ELSEWHERE
            </h3>
            <FooterLinkColumn links={FOOTER_COLUMNS.elsewhere} />
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 border-t border-outline-variant/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-label text-label-xs text-outline">
            {FOOTER_CONTENT.copyright}
          </p>
          <p className="font-label text-label-xs text-outline tabular-nums">
            {FOOTER_CONTENT.lastUpdated}
          </p>
        </div>
      </SectionContainer>
    </footer>
  );
}
