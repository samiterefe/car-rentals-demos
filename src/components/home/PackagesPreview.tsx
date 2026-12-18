import { packages, packagesNote } from "@/data/packages";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackageCard } from "@/components/packages/PackageCard";
import { Reveal } from "@/components/motion/Reveal";

export function PackagesPreview() {
  return (
    <Section tone="dark" labelledBy="packages-title" className="border-t border-ivory/5">
      <SectionHeading
        id="packages-title"
        tone="light"
        align="center"
        eyebrow="Wedding Packages"
        title="Three ways to arrive beautifully."
        description="Start from a package idea and we will tailor the vehicles, décor and timings to your celebration."
      />
      <ul className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-8">
        {packages.map((pkg, i) => (
          <Reveal as="li" key={pkg.id} delay={i * 0.1}>
            <PackageCard pkg={pkg} index={i} />
          </Reveal>
        ))}
      </ul>
      <Reveal className="mt-12 flex flex-col items-center gap-4 text-center">
        <p className="max-w-2xl text-[0.875rem] text-ivory/50">{packagesNote}</p>
        <TextLink href="/packages" tone="light">
          Compare packages in detail
        </TextLink>
      </Reveal>
    </Section>
  );
}
