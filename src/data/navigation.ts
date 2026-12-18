import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Fleet", href: "/fleet" },
  { label: "Wedding Packages", href: "/packages" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** The header's call-to-action destination. */
export const quoteHref = "/contact#inquiry";

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore",
    items: [
      { label: "Our Fleet", href: "/fleet" },
      { label: "Wedding Packages", href: "/packages" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Request a Quote", href: quoteHref },
    ],
  },
];
