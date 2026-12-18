import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { VehicleDetail, VehicleDetailSkeleton } from "@/components/fleet/VehicleDetail";
import { getVehicle, sortedVehicles } from "@/lib/fleet";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return sortedVehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/fleet/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) return { title: "Vehicle not found" };
  return pageMetadata({
    title: vehicle.name,
    description: `${vehicle.name} — ${vehicle.tagline} ${vehicle.category}, ${vehicle.seats} seats. Request a quote for your wedding or event.`,
    path: `/fleet/${vehicle.slug}`,
    image: vehicle.images[0],
  });
}

async function VehicleContent({ params }: { params: PageProps<"/fleet/[slug]">["params"] }) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();
  return <VehicleDetail vehicle={vehicle} />;
}

export default function VehiclePage({ params }: PageProps<"/fleet/[slug]">) {
  return (
    <Suspense fallback={<VehicleDetailSkeleton />}>
      <VehicleContent params={params} />
    </Suspense>
  );
}
