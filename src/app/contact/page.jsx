import { getPageMetadata } from "@/config/site";
import { ArrowUpRight, Mail } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import ContactForm from "@/components/sections/contact-form";
import EmblemImage from "@/components/shared/emblem-image";
import PageHero from "@/components/shared/page-hero";
import SectionContainer from "@/components/shared/section-container";
import { CONTACT_IDENTITY, CONTACT_PAGE, GOOD_REASONS } from "@/data/contact";

export const metadata = getPageMetadata(
  "/contact",
  "Contact — Dhruvrajsinh Parmar",
  "Get in touch with Dhruvrajsinh Parmar for product strategy, startup partnerships, investment discussions, and advisory work.",
);

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main id="top" tabIndex={-1} className="min-w-0 flex-1">
        <PageHero
          breadcrumb={CONTACT_PAGE.breadcrumb}
          eyebrow={CONTACT_PAGE.eyebrow}
          contentClassName="max-w-[42rem]"
          title={
            <>
              {CONTACT_PAGE.titleTop}
              <br />
              <span className="italic text-primary">
                {CONTACT_PAGE.titleAccent}
              </span>
            </>
          }
          lead={CONTACT_PAGE.lead}
        />

        {/* Contact Form & Direct Info */}
        <section className="py-section">
          <SectionContainer>
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.44fr)_minmax(0,1fr)] lg:gap-12">
              {/* Left: Contact Form */}
              <div className="min-w-0">
                <ContactForm />
              </div>

              {/* Right: Direct Contact Cards */}
              <aside
                data-reveal="stagger"
                className="min-w-0 flex flex-col gap-4"
              >
                {/* Founder Identity Card */}
                <div className="rounded-lg bg-surface-container-low border border-outline-variant p-4 flex items-center gap-3.5">
                  <EmblemImage
                    src={CONTACT_IDENTITY.avatarSrc}
                    alt={CONTACT_IDENTITY.name}
                    fallbackText="DRP"
                    size={64}
                    className="aspect-[832/1080] h-12 w-auto rounded-md ring-1 ring-outline-variant lg:h-16"
                    fallbackClassName="bg-surface-container text-primary text-label-xs"
                  />
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <p className="font-body text-body-sm text-on-surface">
                      {CONTACT_IDENTITY.name}
                    </p>
                    <p className="font-body text-label-xs text-secondary">
                      {CONTACT_IDENTITY.role}
                    </p>
                  </div>
                </div>

                {/* Email Card */}
                <a
                  href={`mailto:${CONTACT_IDENTITY.email}`}
                  className="rounded-lg bg-surface-container-low border border-outline-variant p-4 flex items-center justify-between gap-3 hover:border-primary/60 transition-colors duration-state-change group"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                      EMAIL
                    </span>
                    <span className="font-body text-body-md wrap-anywhere text-on-surface group-hover:text-primary transition-colors duration-state-change">
                      {CONTACT_IDENTITY.email}
                    </span>
                  </div>
                  <Mail
                    className="w-4 h-4 text-outline group-hover:text-primary transition-colors duration-state-change shrink-0"
                    aria-hidden="true"
                  />
                </a>

                {/* LinkedIn Card */}
                <a
                  href={CONTACT_IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-surface-container-low border border-outline-variant p-4 flex items-center justify-between gap-3 hover:border-primary/60 transition-colors duration-state-change group"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                      LINKEDIN
                    </span>
                    <span className="font-body text-body-md wrap-anywhere text-on-surface group-hover:text-primary transition-colors duration-state-change">
                      {CONTACT_IDENTITY.name}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-outline group-hover:text-primary transition-colors duration-state-change shrink-0"
                    aria-hidden="true"
                  />
                </a>

                {/* Good Reasons to Get in Touch */}
                <div className="rounded-lg bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-3">
                  <h2 className="font-label text-label-xs text-outline uppercase tracking-widest">
                    GOOD REASONS TO GET IN TOUCH
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {GOOD_REASONS.map((reason) => (
                      <span
                        key={reason}
                        className="inline-flex items-center rounded-full bg-surface-container border border-outline-variant px-2.5 py-1 font-body text-label-xs text-secondary"
                      >
                        {reason}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="font-label text-label-xs text-outline px-1">
                  {CONTACT_IDENTITY.locationNote}
                </p>
              </aside>
            </div>
          </SectionContainer>
        </section>
      </main>

      <Footer />
    </div>
  );
}
