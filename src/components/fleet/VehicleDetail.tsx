import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { brand } from "@/config/brand";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { formatSeats, getRelatedVehicles } from "@/lib/fleet";
import type { Vehicle } from "@/types";
import { VehicleCard } from "./VehicleCard";
import { VehicleGallery } from "./VehicleGallery";
import { AvailabilityBadge } from "./VehicleMeta";

export function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const related = getRelatedVehicles(vehicle, 3);
  const specs: { label: string; value: string }[] = [
    { label: "Category", value: vehicle.category },
    { label: "Seating", value: formatSeats(vehicle.seats) },
    { label: "Transmission", value: vehicle.transmission },
    ...(vehicle.year ? [{ label: "Model year", value: String(vehicle.year) }] : []),
    ...(vehicle.colour ? [{ label: "Colour", value: vehicle.colour }] : []),
    { label: "Make", value: vehicle.brand },
  ];

  return (
    <>
      <section aria-labelledby="vehicle-title" className="bg-ink pb-14 pt-32 text-ivory sm:pt-36 lg:pb-16 lg:pt-40">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-ivory/50">
              <li>
                <Link href="/fleet" className="inline-flex min-h-11 items-center hover:text-ivory">
                  Our Fleet
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="text-ivory/80">
                {vehicle.name}
              </li>
            </ol>
          </nav>
          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow text-accent">{vehicle.category}</p>
                <AvailabilityBadge vehicle={vehicle} />
              </div>
              <h1 id="vehicle-title" className="display mt-4 text-5xl sm:text-6xl lg:text-7xl">
                {vehicle.name}
              </h1>
              <p className="display mt-5 text-2xl italic text-ivory/70">{vehicle.tagline}</p>
            </Reveal>
            <Reveal delay={0.1} className="shrink-0">
              <ButtonLink href="#inquiry" size="lg" icon={<ChevronRight aria-hidden className="size-4 rotate-90" />}>
                {brand.cta.requestVehicle}
              </ButtonLink>
            </Reveal>
          </div>
        </Container>
      </section>

      <section aria-label={`${vehicle.name} details`} className="bg-ivory py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <VehicleGallery images={vehicle.images} name={vehicle.name} />
            {brand.demo.enabled && (
              <IllustrativeTag className="mt-4">Representative photography</IllustrativeTag>
            )}

            <dl className="mt-12 grid grid-cols-2 gap-px border border-ink/10 bg-ink/10 sm:grid-cols-3">
              {specs.map((s) => (
                <div key={s.label} className="bg-paper p-5">
                  <dt className="eyebrow text-[0.625rem] text-ink/45">{s.label}</dt>
                  <dd className="display mt-2 text-xl">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-14">
              <h2 className="display text-4xl">About this vehicle</h2>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink/70">{vehicle.description}</p>
            </div>

            <div className="mt-12 grid gap-12 sm:grid-cols-2">
              <div>
                <h2 className="eyebrow text-ink/50">Key features</h2>
                <ul className="mt-5 space-y-3">
                  {vehicle.features.map((f) => (
                    <li key={f} className="flex gap-3 leading-snug text-ink/80">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-strong" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="eyebrow text-ink/50">Ideal for</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {vehicle.suitability.map((s) => (
                    <li key={s} className="border border-ink/15 bg-paper px-4 py-2 text-[0.875rem]">
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[0.875rem] leading-relaxed text-ink/55">
                  {brand.services.vehicleNote}
                </p>
              </div>
            </div>
          </div>

          <aside id="inquiry" aria-labelledby="inquiry-title" className="scroll-mt-24 lg:col-span-5">
            <div className="border border-ink/10 bg-paper p-6 sm:p-8 lg:sticky lg:top-28">
              <p className="eyebrow text-accent-strong">Inquiry</p>
              <h2 id="inquiry-title" className="display mt-3 text-[2rem]">
                {brand.cta.requestVehicle}
              </h2>
              <p className="mt-2 mb-8 text-[0.9375rem] text-ink/60">
                Share your date and details — we will confirm availability and a quote directly.
              </p>
              <InquiryForm fixedSelection={vehicle.name} />
            </div>
          </aside>
        </Container>
      </section>

      {related.length > 0 && (
        <Section tone="paper" labelledBy="related-title">
          <SectionHeading id="related-title" eyebrow="You may also like" title="Related vehicles" />
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((v, i) => (
              <Reveal as="li" key={v.id} delay={i * 0.08}>
                <VehicleCard vehicle={v} />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}

/** Lightweight placeholder while URL params resolve during navigation. */
export function VehicleDetailSkeleton() {
  return (
    <div aria-hidden className="bg-ink pb-16 pt-40">
      <Container>
        <div className="h-4 w-32 bg-ivory/10" />
        <div className="mt-8 h-16 w-2/3 max-w-xl bg-ivory/10" />
        <div className="mt-6 h-6 w-1/2 max-w-md bg-ivory/5" />
      </Container>
    </div>
  );
}
