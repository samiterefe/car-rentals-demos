import { brand } from "@/config/brand";
import { images } from "@/config/images";
import { PageHero } from "@/components/layout/PageHero";
import { FleetExplorer } from "@/components/fleet/FleetExplorer";
import { FinalCta } from "@/components/home/FinalCta";
import { Container } from "@/components/ui/Container";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { sortedVehicles } from "@/lib/fleet";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Fleet",
  description: `Browse luxury wedding cars, executive sedans, grand tourers and SUVs available for chauffeured hire in ${brand.location.city}. Filter by category and seats, then request a quote.`,
  path: "/fleet",
  image: images.fleet.bentleyStudio,
});

export default function FleetPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Fleet"
        title="Vehicles worthy of the occasion."
        description="Explore our collection of luxury sedans, grand tourers and SUVs. Every vehicle is presented immaculately and available with a professional driver on request."
        image={images.fleet.bentleyStudio}
      />
      <section aria-label="Vehicle collection" className="bg-ivory py-16 sm:py-20 lg:py-24">
        <Container>
          <FleetExplorer vehicles={sortedVehicles} />
          {brand.demo.enabled && (
            <IllustrativeTag className="mt-16">
              Demo fleet — vehicles and photography are representative examples
            </IllustrativeTag>
          )}
        </Container>
      </section>
      <FinalCta
        title="Not sure which car is right?"
        description="Tell us about your day and we will recommend vehicles that suit your style, guest count and venues."
        image={images.fleet.amgGtHotel}
      />
    </>
  );
}
