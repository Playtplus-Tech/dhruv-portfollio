import { siteConfig } from "@/config/site";

const ROUTES = [
  "",
  "/journey",
  "/ventures",
  "/work",
  "/skills",
  "/lab",
  "/writing",
  "/now",
  "/contact",
];

export default function sitemap() {
  return ROUTES.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: "2026-10-29",
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
