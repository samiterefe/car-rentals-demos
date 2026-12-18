/**
 * Gallery content. Demo photography is representative mood imagery —
 * it does not depict completed bookings. Replace with the client's own
 * photos (with the couples' permission) before going live.
 *
 * `shape` is a layout hint for the editorial grid: "tall" for portrait
 * photos, "wide" for panoramic ones, otherwise square-ish.
 */
import { images } from "@/config/images";
import type { GalleryItem } from "@/types";

const { fleet, details, wedding } = images;

export const galleryCategories = [
  "Luxury Vehicles",
  "Special Moments",
  "Decorations & Details",
  "Venues",
] as const;

export const galleryItems: GalleryItem[] = [
  { id: "g-01", photo: fleet.rollsWraith, category: "Luxury Vehicles", caption: "A white grand tourer, ready for the bride", shape: "tall" },
  { id: "g-02", photo: wedding.coupleLandscape, category: "Special Moments", caption: "Golden hour, together", shape: "wide" },
  { id: "g-03", photo: wedding.ceremonyAisle, category: "Venues", caption: "An aisle in bloom" },
  { id: "g-04", photo: fleet.amgGtHotel, category: "Luxury Vehicles", caption: "Evening arrival at the hotel", shape: "tall" },
  { id: "g-05", photo: wedding.handsRingsBouquet, category: "Decorations & Details", caption: "Rings, roses and promises" },
  { id: "g-06", photo: wedding.celebrationPetals, category: "Special Moments", caption: "Petals and applause", shape: "tall" },
  { id: "g-07", photo: fleet.bentleyStudio, category: "Luxury Vehicles", caption: "Hand-crafted detail", shape: "wide" },
  { id: "g-08", photo: wedding.floralArch, category: "Decorations & Details", caption: "Draped ivory and garden florals" },
  { id: "g-09", photo: wedding.coupleShoreVeil, category: "Special Moments", caption: "By the water", shape: "tall" },
  { id: "g-10", photo: details.mercedesStar, category: "Luxury Vehicles", caption: "The three-pointed star", shape: "tall" },
  { id: "g-11", photo: wedding.ballroom, category: "Venues", caption: "A reception under chandeliers", shape: "wide" },
  { id: "g-12", photo: wedding.bridalBouquetRoses, category: "Decorations & Details", caption: "Peach and ivory roses", shape: "tall" },
  { id: "g-13", photo: fleet.gClassSilver, category: "Luxury Vehicles", caption: "A convoy lead with presence" },
  { id: "g-14", photo: wedding.monochromeVeil, category: "Special Moments", caption: "A quiet moment", shape: "wide" },
  { id: "g-15", photo: wedding.tieredCake, category: "Decorations & Details", caption: "Three tiers of roses", shape: "tall" },
  { id: "g-16", photo: wedding.ceremonyChairs, category: "Decorations & Details", caption: "Garlands for two" },
  { id: "g-17", photo: fleet.bmw7Coast, category: "Luxury Vehicles", caption: "Executive comfort for family", shape: "wide" },
  { id: "g-18", photo: wedding.candlelitVenue, category: "Venues", caption: "Candles and sheer curtains", shape: "tall" },
  { id: "g-19", photo: wedding.coupleLakeside, category: "Special Moments", caption: "Autumn by the lake" },
  { id: "g-20", photo: wedding.goldRings, category: "Decorations & Details", caption: "Two gold bands" },
  { id: "g-21", photo: fleet.amgGtBlackFront, category: "Luxury Vehicles", caption: "Low, dark and dramatic" },
  { id: "g-22", photo: wedding.autumnAisle, category: "Venues", caption: "A forest ceremony", shape: "tall" },
  { id: "g-23", photo: wedding.coupleBlackBeach, category: "Special Moments", caption: "Dancing on the shore", shape: "wide" },
  { id: "g-24", photo: details.chauffeurHands, category: "Luxury Vehicles", caption: "Steady hands at the wheel" },
  { id: "g-25", photo: wedding.tableSetting, category: "Venues", caption: "Greenery and candlelight" },
  { id: "g-26", photo: wedding.mrMrsSign, category: "Decorations & Details", caption: "Mr & Mrs" },
];

/** A curated subset for the homepage preview (order matters for layout). */
export const galleryPreviewIds = ["g-02", "g-04", "g-05", "g-06", "g-07", "g-08"];
