"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import ActionLink from "@/components/shared/action-link";
import SectionContainer from "@/components/shared/section-container";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import { HEADER_CTA, PRIMARY_NAV_LINKS } from "@/data/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/95 backdrop-blur-xs">
      <SectionContainer className="flex h-[calc(var(--header-height)-1px)] items-center justify-between gap-3 xl:gap-6">
        <Link href="/" className="inline-flex shrink-0 items-baseline gap-3">
          <span className="font-headline text-[1.75rem] leading-none font-bold text-on-surface">
            {siteConfig.brandMark}
            <span className="text-primary">.</span>
          </span>
          <span className="hidden font-label text-label-xs uppercase tracking-[.16em] text-outline sm:inline">
            {siteConfig.roleLabel}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {PRIMARY_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={currentPage(pathname, item.matchPath)}
              className="nav-link flex min-h-11 items-center rounded-sm font-body text-body-sm text-secondary transition-colors duration-state-change hover:text-on-surface aria-[current]:text-on-surface"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <ActionLink
            href={HEADER_CTA.href}
            label={HEADER_CTA.label}
            icon="arrow"
            variant="pill"
            className="hidden min-[360px]:inline-flex"
          />
          <MobileNavigation key={pathname} pathname={pathname} />
        </div>
      </SectionContainer>
    </header>
  );
}

function currentPage(pathname, matchPath) {
  if (pathname === matchPath) return "page";
  if (pathname?.startsWith(matchPath + "/")) return "location";
  return undefined;
}

function MobileNavigation({ pathname }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    function closeAtDesktop() {
      if (desktop.matches) setMobileOpen(false);
    }
    desktop.addEventListener("change", closeAtDesktop);
    return () => desktop.removeEventListener("change", closeAtDesktop);
  }, []);

  return (
    <div className="xl:hidden">
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <button
            type="button"
            aria-label="Open navigation menu"
            className="inline-flex size-11 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary/60 hover:text-primary transition-colors duration-state-change"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </SheetTrigger>

        <SheetContent>
          <div className="flex flex-col gap-1 pr-8">
            <SheetTitle>
              {siteConfig.brandMark}
              <span className="text-primary">.</span>
            </SheetTitle>
            <SheetDescription>Navigate sections</SheetDescription>
          </div>

          <nav aria-label="Mobile Primary" className="flex flex-col gap-1">
            {PRIMARY_NAV_LINKS.map((item) => {
              const active = currentPage(pathname, item.matchPath);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active}
                  className={cn(
                    "flex min-h-11 items-center rounded-sm border-l-2 border-transparent px-3 py-2.5 font-body text-body-md transition-colors duration-state-change",
                    active
                      ? "bg-surface-container-low text-on-surface border-l-2 border-primary"
                      : "text-secondary hover:bg-surface-container-low hover:text-on-surface",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-4 border-t border-outline-variant">
            <ActionLink
              href={HEADER_CTA.href}
              label={HEADER_CTA.label}
              icon="arrow"
              variant="pill"
              className="w-full"
              onClick={() => setMobileOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
