/**
 * Typography. Swap these Google fonts per client if desired; the CSS
 * variables are consumed by `--font-display` and `--font-sans` in
 * globals.css, so no component needs to change.
 */
import { Cormorant_Garamond, Manrope } from "next/font/google";

export const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const sansFont = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});
