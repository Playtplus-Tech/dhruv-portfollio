import { siteConfig } from "@/config/site";

export const PRIMARY_NAV_LINKS = [
  { label: "Journey", href: "/journey", matchPath: "/journey" },
  { label: "Ventures", href: "/ventures", matchPath: "/ventures" },
  { label: "Work", href: "/work", matchPath: "/work" },
  { label: "Skills", href: "/skills", matchPath: "/skills" },
  { label: "Lab", href: "/lab", matchPath: "/lab" },
  { label: "Writing", href: "/writing", matchPath: "/writing" },
  { label: "Now", href: "/now", matchPath: "/now" },
];

export const HEADER_CTA = {
  label: "Let's talk",
  href: "/contact",
};

export const FOOTER_COLUMNS = {
  explore: [
    { label: "Journey", href: "/journey" },
    { label: "Ventures", href: "/ventures" },
    { label: "Work", href: "/work" },
    { label: "Skills", href: "/skills" },
    { label: "Lab", href: "/lab" },
    { label: "Writing", href: "/writing" },
    { label: "Now", href: "/now" },
  ],
  more: [
    { label: "Career chapters", href: "/journey#chapter-01" },
    { label: "Progress Log", href: "/journey#chapter-07" },
    { label: "Recognition", href: "/#recognition" },
    { label: "Work overview", href: "/work" },
    { label: "Founder overview", href: "/" },
    { label: "Contact", href: "/contact" },
  ],
  elsewhere: [
    {
      label: "LinkedIn",
      href: siteConfig.linkedinUrl,
      icon: "external",
      isExternal: true,
    },
    {
      label: "PlaytPlus",
      href: "https://playtplus.com",
      icon: "external",
      isExternal: true,
    },
    { label: "Nox Official venture", href: "/ventures#nox-official" },
    {
      label: "Dhruvraj@playtplus.com",
      href: "mailto:Dhruvraj@playtplus.com",
      isMailto: true,
    },
  ],
};

export const FOOTER_CONTENT = {
  closingHeadlineTop: "Still learning. Still building.",
  closingHeadlineAccent: "Always moving forward.",
  tagline:
    "Building businesses, exploring technologies, understanding people, and learning something new along the way.",
  copyright: "© 2026 Dhruvrajsinh Parmar. Mumbai, India.",
  lastUpdated: "Last updated 29 October 2026",
};
