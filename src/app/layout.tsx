import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { brand, siteUrl } from "@/config/brand";
import { displayFont, sansFont } from "@/config/fonts";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileInquiryBar } from "@/components/layout/MobileInquiryBar";
import { StructuredData } from "@/components/layout/StructuredData";
import { pageMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ path: "/" }),
  title: {
    default: brand.seo.defaultTitle,
    template: brand.seo.titleTemplate,
  },
  applicationName: brand.name,
  keywords: [...brand.seo.keywords],
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: brand.theme.ink,
};

/** Brand colours from config, exposed as CSS variables for Tailwind tokens. */
const themeVars = {
  "--brand-ink": brand.theme.ink,
  "--brand-surface": brand.theme.surface,
  "--brand-accent": brand.theme.accent,
  "--brand-accent-strong": brand.theme.accentStrong,
  "--brand-ivory": brand.theme.ivory,
  "--brand-paper": brand.theme.paper,
  "--brand-muted": brand.theme.muted,
} as CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={brand.locale.language}
      style={themeVars}
      className={`${displayFont.variable} ${sansFont.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        {/* Without JavaScript, never leave scroll-reveal content hidden. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <MobileInquiryBar />
        </MotionProvider>
        <StructuredData />
      </body>
    </html>
  );
}
