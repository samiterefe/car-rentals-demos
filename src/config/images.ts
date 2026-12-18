/**
 * ─────────────────────────────────────────────────────────────────────
 *  IMAGE REGISTRY
 * ─────────────────────────────────────────────────────────────────────
 *  All photography is imported once here and referenced by key from
 *  content files. Static imports give Next.js the intrinsic size (no
 *  layout shift) and a blur placeholder for free.
 *
 *  To replace a photo: drop the new file into `src/assets/images/…`,
 *  update the import path below and adjust the alt text. Remote URLs
 *  also work (`src: "https://…"`) if the host is listed in
 *  `next.config.ts` → `images.remotePatterns`.
 *
 *  Demo photography: Unsplash (https://unsplash.com/license). Replace
 *  vehicle photos with the client's own fleet before going live.
 * ─────────────────────────────────────────────────────────────────────
 */
import type { Photo } from "@/types";

// Fleet
import rollsWraith from "@/assets/images/fleet/rolls-royce-wraith-white.jpg";
import bentleyStudio from "@/assets/images/fleet/bentley-flying-spur-studio.jpg";
import clsStudio from "@/assets/images/fleet/mercedes-cls-studio.jpg";
import c63Front from "@/assets/images/fleet/mercedes-c63-front.jpg";
import claStreet from "@/assets/images/fleet/mercedes-cla-street.jpg";
import bmw7Coast from "@/assets/images/fleet/bmw-7-series-coast.jpg";
import bmw5Black from "@/assets/images/fleet/bmw-5-series-black.jpg";
import bmwM5Road from "@/assets/images/fleet/bmw-m5-white-road.jpg";
import bmwM5Front from "@/assets/images/fleet/bmw-m5-white-front.jpg";
import rangeRoverSport from "@/assets/images/fleet/range-rover-sport-black.jpg";
import gClassSilver from "@/assets/images/fleet/mercedes-g-class-silver.jpg";
import glaGarage from "@/assets/images/fleet/mercedes-gla-garage.jpg";
import amgGtHotel from "@/assets/images/fleet/mercedes-amg-gt-hotel-night.jpg";
import amgGtBlackFront from "@/assets/images/fleet/mercedes-amg-gt-black-front.jpg";
import amgGtGrey from "@/assets/images/fleet/mercedes-amg-gt-grey.jpg";
import amgGtSilverCity from "@/assets/images/fleet/mercedes-amg-gt-silver-city.jpg";
import amgGtHarbour from "@/assets/images/fleet/mercedes-amg-gt-harbour.jpg";

// Details
import mercedesStar from "@/assets/images/details/mercedes-star.jpg";
import chauffeurHands from "@/assets/images/details/chauffeur-hands.jpg";
import bmwGrille from "@/assets/images/details/bmw-grille.jpg";

// Wedding
import brideBouquetWarm from "@/assets/images/wedding/bride-bouquet-warm.jpg";
import handsRingsBouquet from "@/assets/images/wedding/hands-rings-bouquet.jpg";
import coupleWalkPalms from "@/assets/images/wedding/couple-walk-palms.jpg";
import holdingHands from "@/assets/images/wedding/holding-hands.jpg";
import celebrationPetals from "@/assets/images/wedding/celebration-petals.jpg";
import bouquetCouple from "@/assets/images/wedding/bouquet-couple.jpg";
import ceremonyAisle from "@/assets/images/wedding/ceremony-aisle.jpg";
import ceremonyChairs from "@/assets/images/wedding/ceremony-chairs.jpg";
import coupleLandscape from "@/assets/images/wedding/couple-landscape.jpg";
import mrMrsSign from "@/assets/images/wedding/mr-mrs-sign.jpg";
import floralArch from "@/assets/images/wedding/floral-arch.jpg";
import coupleShoreVeil from "@/assets/images/wedding/couple-shore-veil.jpg";
import bridalBouquetRoses from "@/assets/images/wedding/bridal-bouquet-roses.jpg";
import coupleLakeside from "@/assets/images/wedding/couple-lakeside.jpg";
import veilEmbrace from "@/assets/images/wedding/veil-embrace.jpg";
import candlelitVenue from "@/assets/images/wedding/candlelit-venue.jpg";
import monochromeVeil from "@/assets/images/wedding/monochrome-veil.jpg";
import goldRings from "@/assets/images/wedding/gold-rings.jpg";
import gownWindow from "@/assets/images/wedding/gown-window.jpg";
import ringsOnRoses from "@/assets/images/wedding/rings-on-roses.jpg";
import tieredCake from "@/assets/images/wedding/tiered-cake.jpg";
import tableSetting from "@/assets/images/wedding/table-setting.jpg";
import coupleBouquetGarden from "@/assets/images/wedding/couple-bouquet-garden.jpg";
import autumnAisle from "@/assets/images/wedding/autumn-aisle.jpg";
import engagementRing from "@/assets/images/wedding/engagement-ring.jpg";
import bridalShoes from "@/assets/images/wedding/bridal-shoes.jpg";
import ballroom from "@/assets/images/wedding/ballroom.jpg";
import coupleBlackBeach from "@/assets/images/wedding/couple-black-beach.jpg";
import receptionTable from "@/assets/images/wedding/reception-table.jpg";

const photo = (
  src: Photo["src"],
  alt: string,
  focus?: string,
): Photo => ({ src, alt, focus });

export const images = {
  fleet: {
    rollsWraith: photo(rollsWraith, "Two-tone white and black Rolls-Royce Wraith on a palm-lined driveway", "50% 70%"),
    bentleyStudio: photo(bentleyStudio, "Dark grey Bentley Flying Spur front wheel and grille in low light", "60% 55%"),
    clsStudio: photo(clsStudio, "Black Mercedes-Benz sedan in silhouette under a single studio light", "65% 55%"),
    c63Front: photo(c63Front, "Grey Mercedes-AMG C-Class sedan with a yellow racing stripe, front view", "50% 60%"),
    claStreet: photo(claStreet, "Grey Mercedes-Benz CLA parked on a cobblestone street lined with autumn trees", "50% 70%"),
    bmw7Coast: photo(bmw7Coast, "Silver BMW 7 Series parked by the water on a sunny day", "45% 55%"),
    bmw5Black: photo(bmw5Black, "Black BMW 5 Series sedan in an open car park under a blue sky", "50% 60%"),
    bmwM5Road: photo(bmwM5Road, "White BMW M5 driving along a palm-lined road", "50% 55%"),
    bmwM5Front: photo(bmwM5Front, "White BMW M5 sedan photographed from the front", "50% 60%"),
    rangeRoverSport: photo(rangeRoverSport, "Black Range Rover Sport in front of a dark garage door", "50% 55%"),
    gClassSilver: photo(gClassSilver, "Silver Mercedes-Benz G-Class on a cobblestone street", "50% 60%"),
    glaGarage: photo(glaGarage, "White Mercedes-AMG SUV under dramatic red lighting in a garage", "50% 55%"),
    amgGtHotel: photo(amgGtHotel, "Red Mercedes-AMG GT parked at a hotel entrance at night", "50% 85%"),
    amgGtBlackFront: photo(amgGtBlackFront, "Black Mercedes-AMG GT front grille on an autumn street", "50% 55%"),
    amgGtGrey: photo(amgGtGrey, "Matte grey Mercedes-AMG GT R with yellow accents", "50% 60%"),
    amgGtSilverCity: photo(amgGtSilverCity, "Silver Mercedes-AMG GT with a city skyline behind it", "50% 70%"),
    amgGtHarbour: photo(amgGtHarbour, "Black Mercedes-AMG GT at a harbour with yachts and hills behind", "50% 75%"),
  },
  details: {
    mercedesStar: photo(mercedesStar, "Close-up of a Mercedes-Benz star hood ornament with raindrops"),
    chauffeurHands: photo(chauffeurHands, "Driver's hands on a leather steering wheel at sunset", "40% 50%"),
    bmwGrille: photo(bmwGrille, "Close-up of a dark BMW kidney grille and headlight"),
  },
  wedding: {
    brideBouquetWarm: photo(brideBouquetWarm, "Bride holding a bouquet of roses and greenery in warm evening light", "60% 50%"),
    handsRingsBouquet: photo(handsRingsBouquet, "Newlyweds' hands with wedding rings resting on a bridal bouquet"),
    coupleWalkPalms: photo(coupleWalkPalms, "Bride and groom walking hand in hand beneath palm trees"),
    holdingHands: photo(holdingHands, "Bride and groom holding hands, their shadows on the grass"),
    celebrationPetals: photo(celebrationPetals, "Couple kissing as guests shower them with petals"),
    bouquetCouple: photo(bouquetCouple, "Bride holding a peach and white bouquet beside the groom"),
    ceremonyAisle: photo(ceremonyAisle, "Outdoor ceremony aisle lined with gold chairs and rose arrangements"),
    ceremonyChairs: photo(ceremonyChairs, "Two decorated wedding chairs with floral garlands on a lawn"),
    coupleLandscape: photo(coupleLandscape, "Bride and groom walking across hills at golden hour", "70% 70%"),
    mrMrsSign: photo(mrMrsSign, "Wooden 'Mr & Mrs' sign among spring leaves"),
    floralArch: photo(floralArch, "Wedding arch draped in ivory fabric with a floral arrangement"),
    coupleShoreVeil: photo(coupleShoreVeil, "Couple embracing on the shore with a long flowing veil"),
    bridalBouquetRoses: photo(bridalBouquetRoses, "Bridal bouquet of peach and white roses"),
    coupleLakeside: photo(coupleLakeside, "Smiling bride and groom by a lake in autumn"),
    veilEmbrace: photo(veilEmbrace, "Couple embracing beneath a veil in a golden field"),
    candlelitVenue: photo(candlelitVenue, "Bright reception venue with candles, petals and sheer curtains"),
    monochromeVeil: photo(monochromeVeil, "Black and white photo of a couple sharing a kiss beneath a veil"),
    goldRings: photo(goldRings, "Two gold wedding rings on a white surface"),
    gownWindow: photo(gownWindow, "Wedding gown hanging in a bright bay window"),
    ringsOnRoses: photo(ringsOnRoses, "Wedding rings resting on pink roses"),
    tieredCake: photo(tieredCake, "Three-tier white wedding cake decorated with fresh roses"),
    tableSetting: photo(tableSetting, "Reception table set with greenery, candles and white plates"),
    coupleBouquetGarden: photo(coupleBouquetGarden, "Bride holding a pink bouquet beside the groom in a garden"),
    autumnAisle: photo(autumnAisle, "Ceremony aisle in an autumn forest scattered with petals"),
    engagementRing: photo(engagementRing, "Hands joined to show an engagement ring"),
    bridalShoes: photo(bridalShoes, "Pair of embellished bridal shoes in winter light"),
    ballroom: photo(ballroom, "Grand ballroom with chandeliers and gold reception chairs"),
    coupleBlackBeach: photo(coupleBlackBeach, "Bride and groom dancing on a black sand beach"),
    receptionTable: photo(receptionTable, "Elegant reception table under crystal chandeliers"),
  },
} as const;

/** Default social-share image (Open Graph). */
export const ogImage = images.fleet.clsStudio;
