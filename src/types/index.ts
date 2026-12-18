import type { StaticImageData } from "next/image";

/**
 * A photo used anywhere on the site. `src` is either a static import
 * (preferred — gives automatic dimensions and blur placeholders) or a
 * remote URL allowed in `next.config.ts` → `images.remotePatterns`.
 */
export interface Photo {
  src: StaticImageData | string;
  alt: string;
  /** CSS object-position, e.g. "70% 50%", for art-directing crops. */
  focus?: string;
}

export type Transmission = "Automatic" | "Manual";

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  name: string;
  category: string;
  year?: number;
  transmission: Transmission;
  seats: number;
  /** One-line summary for cards. */
  tagline: string;
  description: string;
  features: string[];
  /** Occasions this vehicle suits, e.g. "Bridal car". */
  suitability: string[];
  colour?: string;
  images: Photo[];
  featured?: boolean;
  sortOrder: number;
  /**
   * Only set this from real, current business data. Leave undefined
   * for demo content — nothing is shown when it is missing.
   */
  availability?: "available" | "limited" | "unavailable";
}

export interface WeddingPackage {
  id: string;
  name: string;
  tagline: string;
  idealFor: string;
  weddingType: string;
  /** Illustrative example only, e.g. "3–5 vehicles". */
  vehicleCount: string;
  /** Example combinations; references vehicle slugs where possible. */
  sampleCombination: { label: string; vehicleSlug?: string }[];
  highlights: string[];
  image: Photo;
  featured?: boolean;
}

export type GalleryCategory = string;

export interface GalleryItem {
  id: string;
  photo: Photo;
  category: GalleryCategory;
  caption: string;
  /** Layout hint for the editorial grid. */
  shape?: "tall" | "wide" | "square";
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
  /** Mark sample/illustrative testimonials so they are labelled on-site. */
  illustrative: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ValuePoint {
  title: string;
  description: string;
  icon: IconName;
}

export interface ProcessStep {
  title: string;
  description: string;
  icon: IconName;
}

/** Icons that content files may reference by name. */
export type IconName =
  | "car"
  | "chauffeur"
  | "planning"
  | "message"
  | "search"
  | "select"
  | "send"
  | "confirm"
  | "gem"
  | "flower"
  | "route"
  | "shield";
