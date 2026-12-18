/**
 * Editorial copy for the homepage and About page. Everything here is
 * editable per client. Keep claims factual: do not add years in
 * business, customer counts or awards unless they are verified.
 */
import { images } from "@/config/images";
import type { ProcessStep, ValuePoint } from "@/types";

export const story = {
  eyebrow: "Our Philosophy",
  title: "More Than Transportation. Part of Your Story.",
  paragraphs: [
    "The car that carries you to your wedding appears in your photographs, your videos and your memories for years to come. It is the first thing your guests see as you arrive, and the last as you leave together.",
    "That is why we treat wedding transportation as part of the celebration — not a logistics task. Every vehicle is chosen, prepared and presented with the same care you have put into the rest of your day.",
  ],
  image: images.fleet.bentleyStudio,
  secondaryImage: images.wedding.handsRingsBouquet,
};

export const valuePoints: ValuePoint[] = [
  {
    title: "Elegant Vehicle Selection",
    description:
      "A curated line-up of luxury sedans, grand tourers and SUVs chosen for how they look and feel on a wedding day.",
    icon: "car",
  },
  {
    title: "Chauffeur Service",
    description:
      "Professional, smartly dressed drivers can be arranged so you can focus on the moment, not the road.",
    icon: "chauffeur",
  },
  {
    title: "Personalised Wedding Planning",
    description:
      "We help plan vehicles, colours, décor and timings around your ceremony, photos and reception.",
    icon: "planning",
  },
  {
    title: "Direct, Easy Inquiries",
    description:
      "Send an inquiry in under a minute on WhatsApp and talk directly with the team — no forms lost in an inbox.",
    icon: "message",
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Explore the fleet",
    description: "Browse vehicles by style, size and occasion.",
    icon: "search",
  },
  {
    title: "Choose your vehicles",
    description: "Pick a single car, a package idea or your own convoy.",
    icon: "select",
  },
  {
    title: "Send your inquiry",
    description: "Share your date and details — it opens straight in WhatsApp.",
    icon: "send",
  },
  {
    title: "Confirm directly",
    description: "We confirm availability, details and a quote with you personally.",
    icon: "confirm",
  },
];

export const about = {
  hero: {
    eyebrow: "About Us",
    title: "Every Journey Begins With an Arrival.",
    description:
      "We provide elegant wedding cars and luxury chauffeured vehicles for couples and families who care about the details.",
    image: images.wedding.coupleLandscape,
  },
  intro: {
    title: "Why we exist",
    paragraphs: [
      "Weddings are full of carefully planned moments — the dress, the flowers, the venue. Transportation deserves the same attention, yet it is often an afterthought arranged at the last minute.",
      "We set out to change that: to make the cars that carry couples and their families a graceful, reliable and beautiful part of the celebration.",
    ],
    image: images.wedding.brideBouquetWarm,
  },
  principles: [
    {
      title: "Presentation",
      description:
        "Vehicles are cleaned, detailed and checked before every booking, and décor is fitted with care so it looks right in photographs.",
      icon: "gem",
    },
    {
      title: "Punctuality",
      description:
        "Routes and timings are planned in advance around your ceremony, photos and reception, with time built in for the unexpected.",
      icon: "route",
    },
    {
      title: "Personal service",
      description:
        "You talk directly with the people organising your vehicles — before the day and on it.",
      icon: "chauffeur",
    },
    {
      title: "Discretion & care",
      description:
        "Calm, courteous drivers who respect your guests, your gown and your schedule.",
      icon: "shield",
    },
  ] satisfies ValuePoint[],
  approach: {
    title: "How we look after your day",
    items: [
      {
        title: "Before",
        text: "We help you choose vehicles, agree colours and décor, and confirm routes and timings.",
      },
      {
        title: "On the day",
        text: "Vehicles arrive prepared and on schedule, with drivers briefed on every stop.",
      },
      {
        title: "After",
        text: "From the reception exit to the final drop-off, the journey ends as smoothly as it began.",
      },
    ],
    image: images.details.chauffeurHands,
  },
};
