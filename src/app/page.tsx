import { Hero } from "@/components/home/Hero";
import { Story } from "@/components/home/Story";
import { FeaturedFleet } from "@/components/home/FeaturedFleet";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { PackagesPreview } from "@/components/home/PackagesPreview";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Story />
      <FeaturedFleet />
      <WhyChooseUs />
      <PackagesPreview />
      <GalleryPreview />
      <HowItWorks />
      <Testimonials />
      <FinalCta />
    </>
  );
}
