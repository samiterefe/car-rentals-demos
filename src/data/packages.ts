/**
 * Wedding package concepts. These are illustrative examples, not
 * published offers: no prices, no guaranteed vehicles. Every package
 * is labelled "illustrative" on the site and leads to a custom quote.
 */
import { images } from "@/config/images";
import type { WeddingPackage } from "@/types";

export const packagesNote =
  "Package contents are illustrative examples. Final vehicles, timings and pricing are confirmed directly with our team for your date.";

export const packages: WeddingPackage[] = [
  {
    id: "classic-elegance",
    name: "Classic Elegance",
    tagline: "One beautiful car, perfectly presented.",
    idealFor:
      "Couples who want an elegant, simple arrival without a full convoy.",
    weddingType: "Intimate ceremonies and city weddings",
    vehicleCount: "1–2 vehicles",
    sampleCombination: [
      { label: "Bentley Flying Spur for the couple", vehicleSlug: "bentley-flying-spur" },
      { label: "Optional BMW 5 Series for family", vehicleSlug: "bmw-5-series" },
    ],
    highlights: [
      "Professionally presented bridal car",
      "Tasteful floral or ribbon décor (on request)",
      "Planned pick-up and ceremony route",
      "Chauffeur in formal attire (on request)",
    ],
    image: images.fleet.bentleyStudio,
  },
  {
    id: "premium-celebration",
    name: "Premium Celebration",
    tagline: "A distinctive convoy with a signature lead car.",
    idealFor:
      "Couples looking for a more memorable entrance with a coordinated line-up.",
    weddingType: "Traditional and modern weddings with a wedding party",
    vehicleCount: "3–5 vehicles",
    sampleCombination: [
      { label: "Rolls-Royce Wraith as the bridal car", vehicleSlug: "rolls-royce-wraith" },
      { label: "BMW 7 Series for the couple's family", vehicleSlug: "bmw-7-series" },
      { label: "2–3 matched executive sedans", vehicleSlug: "bmw-5-series" },
    ],
    highlights: [
      "Signature bridal car with coordinated convoy",
      "Matched colours across the line-up",
      "Convoy route planning between venues",
      "Coordinated décor across vehicles (on request)",
    ],
    image: images.fleet.rollsWraith,
    featured: true,
  },
  {
    id: "luxury-convoy",
    name: "Luxury Convoy",
    tagline: "A grand arrival, choreographed from start to finish.",
    idealFor:
      "Couples who want a show-stopping arrival with multiple luxury vehicles.",
    weddingType: "Large celebrations and multi-venue wedding days",
    vehicleCount: "6+ vehicles",
    sampleCombination: [
      { label: "Rolls-Royce or Bentley bridal car", vehicleSlug: "rolls-royce-wraith" },
      { label: "Mercedes-Benz G-Class convoy lead", vehicleSlug: "mercedes-benz-g-class" },
      { label: "Range Rover Sport escorts", vehicleSlug: "range-rover-sport" },
      { label: "Matched sedans for the wedding party", vehicleSlug: "mercedes-benz-cls" },
    ],
    highlights: [
      "Multi-vehicle convoy with lead and escort cars",
      "Dedicated coordination on the day (on request)",
      "Timed arrivals across ceremony, photos and reception",
      "Full décor theme across the convoy (on request)",
    ],
    image: images.fleet.gClassSilver,
  },
];

export const customConvoy = {
  title: "Design Your Own Convoy",
  description:
    "Every wedding is different. Choose any combination of vehicles from our fleet, tell us your colours, venues and timings, and we will put together a tailored proposal.",
  points: [
    "Mix and match any vehicles in the fleet",
    "Colour-matched line-ups (all black, all white or mixed)",
    "Décor to match your wedding theme",
    "Routes planned around your ceremony, photos and reception",
  ],
};
