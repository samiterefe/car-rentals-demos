import { Cog, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatSeats } from "@/lib/fleet";
import type { Vehicle } from "@/types";

/** Compact seats + transmission row. */
export function VehicleMeta({ vehicle, className }: { vehicle: Vehicle; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8125rem]", className)}>
      <li className="flex items-center gap-2">
        <Users aria-hidden strokeWidth={1.5} className="size-4 text-accent" />
        {formatSeats(vehicle.seats)}
      </li>
      <li className="flex items-center gap-2">
        <Cog aria-hidden strokeWidth={1.5} className="size-4 text-accent" />
        {vehicle.transmission}
      </li>
    </ul>
  );
}

const availabilityLabel = {
  available: "Available",
  limited: "Limited availability",
  unavailable: "Currently unavailable",
} as const;

/** Shown only when real availability data has been supplied. */
export function AvailabilityBadge({ vehicle }: { vehicle: Vehicle }) {
  if (!vehicle.availability) return null;
  return (
    <span className="eyebrow bg-ink/80 px-3 py-1.5 text-[0.625rem] text-ivory backdrop-blur">
      {availabilityLabel[vehicle.availability]}
    </span>
  );
}
