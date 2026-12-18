import { brand, siteUrl } from "@/config/brand";

/**
 * LocalBusiness JSON-LD. Only emitted for a real, configured business:
 * structured data enabled, demo mode off and a street address present.
 * This avoids publishing false local-business claims for demo content.
 */
export function StructuredData() {
  const { seo, demo, location, contact, social } = brand;
  if (!seo.structuredData || demo.enabled || !location.address) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: brand.name,
    description: brand.description,
    url: siteUrl,
    telephone: contact.phoneHref,
    ...(contact.email ? { email: contact.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address,
      addressLocality: location.city,
      addressCountry: location.country,
    },
    ...(location.mapsUrl ? { hasMap: location.mapsUrl } : {}),
    sameAs: Object.values(social).filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
