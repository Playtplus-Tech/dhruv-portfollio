import { Playfair_Display, Poppins, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import SectionMotion from "@/components/layout/section-motion";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-spline-mono",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Courier New", "monospace"],
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  icons: {
    icon: { url: "/icon.svg", type: "image/svg+xml", sizes: "any" },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        "dark h-full",
        playfairDisplay.variable,
        poppins.variable,
        splineSansMono.variable,
      )}
    >
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
        <a
          href="#top"
          className="skip-link rounded-md bg-primary px-4 py-3 text-on-primary"
        >
          Skip to content
        </a>
        {children}
        <SectionMotion />
      </body>
    </html>
  );
}
