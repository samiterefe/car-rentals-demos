import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon generated from the brand monogram and theme colours. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: brand.theme.ink,
          color: brand.theme.accent,
          border: `3px solid ${brand.theme.accent}`,
          fontSize: 30,
          fontFamily: "serif",
          letterSpacing: -1,
        }}
      >
        {brand.monogram}
      </div>
    ),
    size,
  );
}
