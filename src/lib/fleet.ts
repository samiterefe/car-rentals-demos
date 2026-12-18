import { vehicles } from "@/data/vehicles";
import type { Vehicle } from "@/types";

export const sortedVehicles: Vehicle[] = [...vehicles].sort(
  (a, b) => a.sortOrder - b.sortOrder,
);

export function getVehicle(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug);
}

export function getFeaturedVehicles(limit = 5): Vehicle[] {
  return sortedVehicles.filter((v) => v.featured).slice(0, limit);
}

/** Vehicles in the same category first, then the rest, excluding itself. */
export function getRelatedVehicles(vehicle: Vehicle, limit = 3): Vehicle[] {
  const others = sortedVehicles.filter((v) => v.id !== vehicle.id);
  const same = others.filter((v) => v.category === vehicle.category);
  const rest = others.filter((v) => v.category !== vehicle.category);
  return [...same, ...rest].slice(0, limit);
}

/** Distinct values present in the data, in first-seen (sort) order. */
function distinct<T>(values: T[]): T[] {
  return Array.from(new Set(values));
}

export const fleetFacets = {
  categories: distinct(sortedVehicles.map((v) => v.category)),
  transmissions: distinct(sortedVehicles.map((v) => v.transmission)),
  seats: distinct(sortedVehicles.map((v) => v.seats)).sort((a, b) => a - b),
};

export function formatSeats(seats: number): string {
  return `${seats} ${seats === 1 ? "seat" : "seats"}`;
}
