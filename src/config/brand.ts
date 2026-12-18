/**
 * ─────────────────────────────────────────────────────────────────────
 *  BRAND CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────
 *  Every business-specific value lives here. To onboard a new client,
 *  edit this file plus the content files in `src/data/` and the image
 *  registry in `src/config/images.ts`. Components never hard-code the
 *  business name, contact details or colours.
 *
 *  Empty strings ("") hide the related UI (e.g. an empty Instagram URL
 *  hides the Instagram icon; an empty `mapsEmbedUrl` hides the map).
 * ─────────────────────────────────────────────────────────────────────
 */

export const brand = {
  name: "Happy Wedding Cars Rental",
  /** Short form used in the logo lock-up and tight spaces. */
  shortName: "Happy Wedding Cars",
  /** Monogram shown in the logo mark and image fallbacks. */
  monogram: "HW",
  /**
   * Optional logo image in /public (e.g. "/logo.svg"). When empty, a
   * typographic wordmark built from `monogram` and `shortName` is used.
   * The logo should read well on dark backgrounds.
   */
  logo: { src: "", width: 160, height: 48 },
  tagline: "Make Every Arrival Unforgettable.",
  supportingLine: "Arrive in Elegance. Celebrate in Style.",
  description:
    "Elegant wedding cars, chauffeured luxury vehicles and wedding convoys for the moments that matter most in Addis Ababa.",

  /**
   * Demo mode labels the site as a fictional showcase. Turn this off
   * only once all content (vehicles, testimonials, contact details) is
   * real and verified for the client.
   */
  demo: {
    enabled: true,
    notice:
      "This is a demonstration website for a fictional business. Vehicles, packages, photos and testimonials are illustrative.",
  },

  location: {
    city: "Addis Ababa",
    country: "Ethiopia",
    /** Street address. Leave empty until a real address is confirmed. */
    address: "",
    /** Link to the business on Google Maps. */
    mapsUrl: "",
    /** Google Maps embed URL (Share → Embed a map → src). Hides the map when empty. */
    mapsEmbedUrl: "",
  },

  contact: {
    /** Display format. */
    phone: "+251 900 000 000",
    /** tel: link format — digits and leading + only. */
    phoneHref: "+251900000000",
    /** International format, digits only, no + or spaces. */
    whatsapp: "251900000000",
    email: "",
    telegram: "",
  },

  hours: [
    { days: "Monday – Saturday", time: "8:00 AM – 8:00 PM" },
    { days: "Sunday", time: "By appointment" },
  ],

  social: {
    instagram: "",
    facebook: "",
    tiktok: "",
    telegram: "",
    youtube: "",
  },

  /**
   * Theme colours. These are written to CSS variables on <html>, so a
   * change here re-themes every component.
   */
  theme: {
    ink: "#101010", // primary dark background
    surface: "#181818", // raised dark surfaces
    accent: "#C5A46D", // champagne gold — use sparingly
    accentStrong: "#A8874F", // accent on light backgrounds (contrast)
    ivory: "#F8F6F1", // light editorial background
    paper: "#FFFFFF",
    muted: "#8B8B8B", // secondary text
  },

  hero: {
    eyebrow: "Luxury Wedding Car Rental",
    title: "Make Every Arrival Unforgettable.",
    description:
      "Discover elegant wedding cars and exceptional transportation for the moments that matter most.",
  },

  cta: {
    primary: "Request a Quote",
    exploreFleet: "Explore Our Fleet",
    planConvoy: "Plan Your Wedding Convoy",
    viewVehicle: "View Vehicle Details",
    requestVehicle: "Request This Vehicle",
    contact: "Contact Us",
    whatsapp: "Chat on WhatsApp",
  },

  /** Short service statements reused on vehicle pages. Keep them accurate. */
  services: {
    vehicleNote:
      "Available with a professional driver and wedding décor on request. Ask us about pairing it with other vehicles for a convoy.",
  },

  inquiry: {
    rentalTypes: [
      "Wedding Day",
      "Wedding Convoy",
      "Engagement or Pre-Wedding Shoot",
      "Corporate or VIP Event",
      "Airport Transfer",
      "Other Occasion",
    ],
    /** Appended to every generated WhatsApp message. */
    disclaimer:
      "I understand this is an inquiry only and availability will be confirmed directly.",
  },

  seo: {
    /** Production URL. Can be overridden with NEXT_PUBLIC_SITE_URL. */
    siteUrl: "https://happyweddingcars.example",
    titleTemplate: "%s | Happy Wedding Cars Rental",
    defaultTitle: "Happy Wedding Cars Rental — Luxury Wedding Cars in Addis Ababa",
    description:
      "Elegant wedding cars, luxury chauffeured vehicles and wedding convoys in Addis Ababa. Explore the fleet and request a quote on WhatsApp.",
    keywords: [
      "wedding car rental Addis Ababa",
      "luxury car rental Ethiopia",
      "wedding convoy Addis Ababa",
      "chauffeur wedding car",
      "Mercedes wedding car",
    ],
    locale: "en_US",
    /**
     * LocalBusiness structured data is emitted only when this is true,
     * demo mode is off and a street address is configured.
     */
    structuredData: true,
  },

  locale: {
    language: "en",
    /** Used if prices are ever added. No prices are shown by default. */
    currency: "ETB",
    timeZone: "Africa/Addis_Ababa",
  },
} as const;

export type Brand = typeof brand;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || brand.seo.siteUrl
).replace(/\/$/, "");
