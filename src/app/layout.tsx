import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/site-shell";
import { MotionObserver } from "@/components/motion-observer";
import { siteConfig } from "@/config/site";
const displayFont = localFont({
  src: [
    { path: "../../public/fonts/space-grotesk-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/space-grotesk-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-space",
  display: "swap",
  preload: true,
});
const bodyFont = localFont({
  src: [
    { path: "../../public/fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});
const monoFont = localFont({
  src: "../../public/fonts/jetbrains-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-mono",
  display: "swap",
  preload: false,
});
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Vardyn Labs — Engineered for What’s Next",
    template: "%s | Vardyn Labs",
  },
  description:
    "Intelligent technology, connected operations and scalable growth systems for ambitious businesses.",
  openGraph: {
    type: "website",
    siteName: "Vardyn Labs",
    title: "Vardyn Labs — Engineered for What’s Next",
    description: "Build. Automate. Grow. Scale.",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = {
  themeColor: "#08090B",
  width: "device-width",
  initialScale: 1,
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navigation />
        <main id="main-content">{children}</main>
        <Footer />
        <MotionObserver />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Vardyn Labs",
              url: siteConfig.url,
              description:
                "AI-powered technology and business transformation company",
            }),
          }}
        />
      </body>
    </html>
  );
}
