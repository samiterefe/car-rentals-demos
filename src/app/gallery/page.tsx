import { brand } from "@/config/brand";
import { images } from "@/config/images";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { FinalCta } from "@/components/home/FinalCta";
import { Container } from "@/components/ui/Container";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Wedding Gallery",
  description:
    "A gallery of luxury wedding cars, elegant details and wedding-day moments — inspiration for your own arrival.",
  path: "/gallery",
  image: images.wedding.coupleLandscape,
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Wedding Gallery"
        title="Moments worth arriving for."
        description="Luxury vehicles, beautiful details and the atmosphere of the day. Select any photo to view it full screen."
        image={images.wedding.monochromeVeil}
      />
      <section aria-label="Photo gallery" className="bg-ivory py-16 sm:py-20 lg:py-24">
        <Container>
          <GalleryGrid items={galleryItems} categories={galleryCategories} />
          {brand.demo.enabled && (
            <IllustrativeTag className="mt-12">
              Representative photography for demonstration — not images of completed bookings
            </IllustrativeTag>
          )}
        </Container>
      </section>
      <FinalCta
        title="Imagine your own arrival."
        description="Tell us about your day and we will help you plan vehicles, colours and décor."
        image={images.fleet.rollsWraith}
      />
    </>
  );
}
