import Link from "next/link";
import { Check } from "lucide-react";
import { brand } from "@/config/brand";
import { ButtonLink } from "@/components/ui/Button";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";
import type { WeddingPackage } from "@/types";

export const packageInquiryHref = (id: string) => `/contact?package=${id}#inquiry`;

/** Compact package summary for the homepage (dark section). */
export function PackageCard({ pkg, index }: { pkg: WeddingPackage; index: number }) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col border bg-surface",
        pkg.featured ? "border-accent/50" : "border-ivory/10",
      )}
    >
      <Link href={`/packages#${pkg.id}`} tabIndex={-1} aria-hidden className="relative block aspect-[4/3] overflow-hidden">
        <Photo
          photo={pkg.image}
          sizes="(min-width: 1024px) 33vw, 100vw"
          imgClassName="transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.04]"
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
        <span className="display absolute bottom-4 left-6 text-6xl text-ivory/20">0{index + 1}</span>
        {pkg.featured && (
          <span className="eyebrow absolute right-4 top-4 bg-accent px-3 py-1.5 text-[0.625rem] text-ink">
            Most requested style
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="eyebrow text-accent">{pkg.vehicleCount}</p>
        <h3 className="display mt-3 text-[2rem]">
          <Link href={`/packages#${pkg.id}`} className="transition-colors hover:text-accent">
            {pkg.name}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-ivory/65">{pkg.idealFor}</p>

        <p className="eyebrow mt-7 text-[0.625rem] text-ivory/40">Example combination</p>
        <ul className="mt-3 space-y-2 text-[0.9375rem] text-ivory/85">
          {pkg.sampleCombination.map((c) => (
            <li key={c.label} className="flex gap-3">
              <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
              {c.label}
            </li>
          ))}
        </ul>

        <ul className="mt-6 space-y-2 border-t border-ivory/10 pt-6 text-[0.875rem] text-ivory/65">
          {pkg.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-3">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex-1" />
        <div className="mt-8 space-y-4">
          <ButtonLink href={packageInquiryHref(pkg.id)} variant={pkg.featured ? "gold" : "outline-light"} className="w-full">
            {brand.cta.primary}
          </ButtonLink>
          <IllustrativeTag tone="light">Illustrative package — no fixed pricing</IllustrativeTag>
        </div>
      </div>
    </article>
  );
}
