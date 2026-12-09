import { PORTRAIT_IMAGES } from "@/data/site-images";

export const siteConfig = {
  name: "Dhruvrajsinh Parmar",
  brandMark: "DRP",
  roleLabel: "FOUNDER & PRODUCT STRATEGIST",
  title: "Dhruvrajsinh Parmar — Founder & Product Strategist",
  description:
    "Official personal portfolio of Dhruvrajsinh Parmar, Founder and CEO of PlaytPlus Technologies Pvt. Ltd. Exploring esports, community building, agriculture, business strategy, software products and AI.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://playtplus.com").replace(
    /\/+$/,
    "",
  ),
  linkedinUrl: "https://in.linkedin.com/in/dhruvrajsinh-parmar-039510211",
  email: "Dhruvraj@playtplus.com",
  location: "Mumbai, India",
  organization: {
    name: "PlaytPlus Technologies Pvt. Ltd.",
    url: "https://playtplus.com",
  },
  keywords: [
    "Dhruvrajsinh Parmar",
    "DRP",
    "PlaytPlus",
    "PlaytPlus Technologies",
    "Founder & Product Strategist",
    "Nox Official",
    "Anidhra Farms",
    "IIT Jodhpur",
    "Mumbai",
    "Venues",
    "Bootstrap",
  ],
};

export function getPageMetadata(
  path,
  title = siteConfig.title,
  description = siteConfig.description,
) {
  const { src, width, height } = PORTRAIT_IMAGES.home;
  const portrait = {
    url: src,
    width,
    height,
    alt: "Portrait of Dhruvrajsinh Parmar",
  };
  const profile = path === "/";

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: profile ? "profile" : "website",
      ...(profile && { firstName: "Dhruvrajsinh", lastName: "Parmar" }),
      locale: "en_IN",
      url: path,
      title,
      description,
      siteName: siteConfig.name,
      images: [portrait],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [portrait],
    },
  };
}

export function getStructuredData() {
  const personId = `${siteConfig.url}/#person`;
  const orgId = `${siteConfig.url}/#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.organization.name,
        url: siteConfig.organization.url,
      },
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        jobTitle: "Founder & CEO",
        worksFor: {
          "@id": orgId,
        },
        url: siteConfig.url,
        email: `mailto:${siteConfig.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mumbai",
          addressCountry: "IN",
        },
        sameAs: [siteConfig.linkedinUrl],
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        mainEntity: {
          "@id": personId,
        },
      },
    ],
  };
}
