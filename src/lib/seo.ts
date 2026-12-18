import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { ogImage } from "@/config/images";
import type { Photo } from "@/types";

interface PageSeo {
  title?: string;
  description?: string;
  path: string;
  image?: Photo;
}

function imageUrl(photo: Photo): string {
  return typeof photo.src === "string" ? photo.src : photo.src.src;
}

/** Per-page metadata with canonical URL and Open Graph defaults. */
export function pageMetadata({ title, description, path, image = ogImage }: PageSeo): Metadata {
  const desc = description ?? brand.seo.description;
  const ogTitle = title ? `${title} | ${brand.name}` : brand.seo.defaultTitle;
  return {
    title: title ?? { absolute: brand.seo.defaultTitle },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: brand.seo.locale,
      url: path,
      title: ogTitle,
      description: desc,
      images: [{ url: imageUrl(image), alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: desc,
      images: [imageUrl(image)],
    },
  };
}
