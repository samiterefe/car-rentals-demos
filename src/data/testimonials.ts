/**
 * Testimonials. The entries below are ILLUSTRATIVE SAMPLES written for
 * this demo — they are not real customer reviews and are labelled as
 * such on the site (`illustrative: true`).
 *
 * Replace them only with genuine feedback the client has permission to
 * publish, and set `illustrative: false` on those entries.
 */
import type { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    quote:
      "The car arrived early, spotless and beautifully decorated. It set the tone for the whole day — our photographer loved it.",
    author: "Sample testimonial",
    context: "Bridal car · Illustrative example",
    illustrative: true,
  },
  {
    id: "t-2",
    quote:
      "We wanted a black-and-white convoy to match our theme and every detail was handled. Communication on WhatsApp was quick and clear.",
    author: "Sample testimonial",
    context: "Wedding convoy · Illustrative example",
    illustrative: true,
  },
  {
    id: "t-3",
    quote:
      "Our parents were driven between the church and the reception in real comfort. Calm, punctual and professional.",
    author: "Sample testimonial",
    context: "Family transport · Illustrative example",
    illustrative: true,
  },
];
