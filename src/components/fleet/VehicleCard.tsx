import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brand } from "@/config/brand";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";
import type { Vehicle } from "@/types";
import { AvailabilityBadge, VehicleMeta } from "./VehicleMeta";

interface VehicleCardProps {
  vehicle: Vehicle;
  tone?: "light" | "dark";
  /** Taller image for editorial feature slots. */
  size?: "default" | "feature";
  sizes?: string;
  headingLevel?: "h2" | "h3";
}

export function VehicleCard({
  vehicle,
  tone = "dark",
  size = "default",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  headingLevel: Heading = "h3",
}: VehicleCardProps) {
  const href = `/fleet/${vehicle.slug}`;
  const onDark = tone === "light";
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className={cn(
          "relative block overflow-hidden",
          size === "feature" ? "aspect-[4/3] lg:aspect-[5/4]" : "aspect-[4/3]",
        )}
      >
        <Photo
          photo={vehicle.images[0]}
          sizes={sizes}
          imgClassName="transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.04]"
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
        <span className="absolute left-4 top-4">
          <AvailabilityBadge vehicle={vehicle} />
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-6">
        <p className={cn("eyebrow", onDark ? "text-accent" : "text-accent-strong")}>
          {vehicle.category}
          {vehicle.year && <span className={onDark ? "text-ivory/40" : "text-ink/35"}> · {vehicle.year}</span>}
        </p>
        <Heading className="display mt-3 text-[1.875rem]">
          <Link href={href} className="transition-colors duration-300 hover:text-accent-strong">
            {vehicle.name}
          </Link>
        </Heading>
        <p className={cn("mt-3 leading-relaxed", onDark ? "text-ivory/65" : "text-ink/60")}>
          {vehicle.tagline}
        </p>
        <VehicleMeta vehicle={vehicle} className={cn("mt-5", onDark ? "text-ivory/80" : "text-ink/75")} />

        <div aria-hidden className="min-h-6 flex-1" />
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t pt-3",
            onDark ? "border-ivory/12" : "border-ink/10",
          )}
        >
          <Link
            href={href}
            className="inline-flex min-h-11 items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em]"
          >
            <span className="sr-only">{vehicle.name}: </span>
            {brand.cta.viewVehicle}
            <ArrowUpRight aria-hidden className="size-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <Link
            href={`${href}#inquiry`}
            className={cn(
              "inline-flex min-h-11 items-center text-[0.75rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 hover:text-accent",
              onDark ? "text-ivory/55" : "text-ink/50",
            )}
          >
            {brand.cta.primary}
            <span className="sr-only"> for the {vehicle.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
