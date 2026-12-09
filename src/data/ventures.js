import { COMPANY_LOGOS } from "@/data/site-images";

export const VENTURES_PAGE = {
  breadcrumb: "Ventures",
  eyebrow: "VENTURES",
  titleTop: "Three industries.",
  titleAccent: "One way of building.",
  lead: "A technology platform, an esports organisation and an agricultural brand look unrelated. Underneath, they share the same playbook: understand the community, earn trust, and build systems that let it grow. PlaytPlus has my full-time focus; Anidhra Farms runs to the rhythm of the mango season, and Nox Official is paused by design, ready to return as a community on PlaytPlus.",
};

export const FEATURED_VENTURE = {
  eyebrow: "FOUNDER & DIRECTOR · 2024 – PRESENT",
  href: "/journey#chapter-07",
  emblem: {
    src: COMPANY_LOGOS.playtplus,
    alt: "PlaytPlus emblem",
    fallbackText: "P+",
  },
  title: "PlaytPlus",
  description:
    "One operating system for communities, events, esports and venues.",
  status: "FULL-TIME FOCUS",
  stats: [
    { label: "Users acquired", value: "Thousands", tabular: false },
    { label: "Organisers in 7 weeks", value: "15", tabular: true },
    { label: "Event categories validated", value: "3", tabular: true },
    { label: "Public launch", value: "Mar 2026", tabular: true },
  ],
};

export const SECONDARY_VENTURES = [
  {
    id: "nox-official",
    variant: "dark",
    eyebrow: "FOUNDER · ESPORTS ERA – PRESENT",
    href: "/journey#chapter-04",
    emblem: {
      src: COMPANY_LOGOS.nox,
      alt: "Nox Official emblem",
      fallbackText: "NX",
    },
    title: "Nox Official",
    description:
      "From a competitive squad to an esports and community organisation.",
    status: "PAUSED BY DESIGN · RETURNING ON PLAYTPLUS",
    stats: [
      { label: "Discord members", value: "40K", tabular: true },
      { label: "Network reach", value: "1M+", tabular: true },
    ],
  },
  {
    id: "anidhra-farms",
    variant: "light",
    eyebrow: "OWNER & OPERATOR · 2021 – PRESENT",
    href: "/journey#chapter-06",
    emblem: {
      src: COMPANY_LOGOS.anidhra,
      alt: "Anidhra Farms Kesar Mango seal",
      fallbackText: "AF",
    },
    title: "Anidhra Farms",
    description:
      "A father-and-son family business, grown into a direct-to-consumer Kesar mango brand.",
    status: "SEASONAL · BUILT AROUND THE SUMMER HARVEST",
    stats: [
      { label: "Signature mango", value: "Kesar", tabular: false },
      { label: "Business model", value: "D2C", tabular: false },
    ],
  },
];

export const VENTURES_CROSS_LINKS = [
  {
    eyebrow: "HELPING OTHER BUSINESSES GROW",
    title: "Advisory work",
    href: "/work#advisory",
  },
  {
    eyebrow: "THE STRUCTURED VIEW",
    title: "Experience",
    href: "/journey#chapter-01",
  },
  {
    eyebrow: "THE FULL STORY",
    title: "Journey",
    href: "/journey",
  },
];
