import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionContainer from "@/components/shared/section-container";

export default function CrossLinksStrip({ items, id }) {
  return (
    <section id={id} className="border-t border-outline-variant/60">
      <SectionContainer className="py-8 sm:py-14 grid grid-cols-1 sm:grid-cols-3 gap-1">
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="flex min-w-0 items-center justify-between gap-3 rounded-lg px-4 py-5 group transition-colors duration-state-change hover:bg-surface-container-low focus-visible:bg-surface-container-low"
          >
            <div className="flex min-w-0 flex-col gap-2">
              <span className="font-label text-label-xs text-outline uppercase tracking-widest">
                {item.eyebrow}
              </span>
              <span className="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
                {item.title}
              </span>
            </div>
            <ArrowRight
              className="card-arrow w-4 h-4 text-outline shrink-0"
              aria-hidden="true"
            />
          </Link>
        ))}
      </SectionContainer>
    </section>
  );
}
