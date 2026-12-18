"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { customConvoy, packages } from "@/data/packages";
import { sortedVehicles } from "@/lib/fleet";
import { InquiryForm, type SelectionGroup } from "./InquiryForm";

const selectionGroups: SelectionGroup[] = [
  { label: "Wedding packages", options: [...packages.map((p) => `${p.name} package`), customConvoy.title] },
  { label: "Vehicles", options: sortedVehicles.map((v) => v.name) },
];

/** Maps ?vehicle=<slug> or ?package=<id> to a preselected option. */
function useInitialSelection() {
  const params = useSearchParams();
  const vehicle = sortedVehicles.find((v) => v.slug === params.get("vehicle"));
  if (vehicle) return { selection: vehicle.name, rentalType: "" };
  const pkgParam = params.get("package");
  if (pkgParam === "custom") return { selection: customConvoy.title, rentalType: "Wedding Convoy" };
  const pkg = packages.find((p) => p.id === pkgParam);
  if (pkg) return { selection: `${pkg.name} package`, rentalType: "Wedding Convoy" };
  return { selection: "", rentalType: "" };
}

function PrefilledForm() {
  const initial = useInitialSelection();
  return (
    <InquiryForm
      key={initial.selection}
      showEmail
      selectionGroups={selectionGroups}
      defaultSelection={initial.selection}
      defaultRentalType={initial.rentalType}
    />
  );
}

/**
 * Contact-page inquiry form. The search-param read is isolated in
 * Suspense so the rest of the page stays statically prerendered; the
 * fallback is the same form without a preselection.
 */
export function ContactInquiry() {
  return (
    <Suspense fallback={<InquiryForm showEmail selectionGroups={selectionGroups} />}>
      <PrefilledForm />
    </Suspense>
  );
}
