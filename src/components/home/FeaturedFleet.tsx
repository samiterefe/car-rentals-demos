import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleCard } from "@/components/fleet/VehicleCard";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { getFeaturedVehicles } from "@/lib/fleet";

/** Editorial grid: two-up first row (7/5), then three equal cards. */
const slots = [
  { span: "lg:col-span-7", size: "feature" as const, sizes: "(min-width: 1024px) 55vw, 100vw" },
  { span: "lg:col-span-5 lg:pt-24", size: "default" as const, sizes: "(min-width: 1024px) 40vw, 100vw" },
  { span: "lg:col-span-4", size: "default" as const, sizes: "(min-width: 1024px) 30vw, 50vw" },
  { span: "lg:col-span-4", size: "default" as const, sizes: "(min-width: 1024px) 30vw, 50vw" },
  { span: "lg:col-span-4", size: "default" as const, sizes: "(min-width: 1024px) 30vw, 50vw" },
];

export function FeaturedFleet() {
  const featured = getFeaturedVehicles(slots.length);
  return (
    <Section tone="dark" labelledBy="fleet-title">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="fleet-title"
          tone="light"
          eyebrow="The Fleet"
          title="Chosen for the way they arrive."
          description="A curated selection of luxury sedans, grand tourers and SUVs — each presented immaculately for your day."
        />
        <Reveal className="shrink-0">
          <ButtonLink href="/fleet" variant="outline-light">
            Explore Our Complete Fleet
          </ButtonLink>
        </Reveal>
      </div>

      <ul className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-x-10">
        {featured.map((vehicle, i) => {
          const slot = slots[i]!;
          return (
            <Reveal
              as="li"
              key={vehicle.id}
              delay={(i % 3) * 0.08}
              className={cn(i === 0 && "sm:col-span-2 lg:col-span-7", i !== 0 && slot.span)}
            >
              <VehicleCard vehicle={vehicle} tone="light" size={slot.size} sizes={slot.sizes} />
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
