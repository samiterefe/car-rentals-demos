import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import type { WeddingPackage } from "@/types";
import { packageInquiryHref } from "./PackageCard";

/** Full editorial presentation of a package (packages page). */
export function PackageFeature({ pkg, index }: { pkg: WeddingPackage; index: number }) {
  const flip = index % 2 === 1;
  const headingId = `${pkg.id}-title`;
  return (
    <article id={pkg.id} aria-labelledby={headingId} className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <Reveal className={cn("relative lg:col-span-6", flip && "lg:order-2 lg:col-start-7")}>
        <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
          <Photo photo={pkg.image} sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <span
          aria-hidden
          className={cn(
            "display absolute -bottom-8 text-[7rem] leading-none text-accent/25 sm:text-[9rem]",
            flip ? "-left-2 lg:-left-10" : "-right-2 lg:-right-10",
          )}
        >
          0{index + 1}
        </span>
      </Reveal>

      <Reveal delay={0.1} className={cn("lg:col-span-5", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="eyebrow text-accent-strong">{pkg.vehicleCount}</p>
          {pkg.featured && (
            <span className="eyebrow bg-ink px-3 py-1.5 text-[0.625rem] text-accent">Most requested style</span>
          )}
        </div>
        <h2 id={headingId} className="display mt-4 text-5xl sm:text-6xl">
          {pkg.name}
        </h2>
        <p className="display mt-4 text-2xl italic text-ink/70">{pkg.tagline}</p>

        <dl className="mt-8 grid gap-6 border-y border-ink/10 py-6 sm:grid-cols-2">
          <div>
            <dt className="eyebrow text-[0.625rem] text-ink/45">Ideal for</dt>
            <dd className="mt-2 leading-relaxed text-ink/75">{pkg.idealFor}</dd>
          </div>
          <div>
            <dt className="eyebrow text-[0.625rem] text-ink/45">Wedding type</dt>
            <dd className="mt-2 leading-relaxed text-ink/75">{pkg.weddingType}</dd>
          </div>
        </dl>

        <h3 className="eyebrow mt-8 text-[0.625rem] text-ink/45">Example vehicle combination</h3>
        <ul className="mt-4 space-y-2">
          {pkg.sampleCombination.map((c) => (
            <li key={c.label}>
              {c.vehicleSlug ? (
                <Link
                  href={`/fleet/${c.vehicleSlug}`}
                  className="group/v inline-flex min-h-9 items-center gap-2 text-[0.9375rem] hover:text-accent-strong"
                >
                  <span aria-hidden className="h-px w-4 bg-accent" />
                  {c.label}
                  <ArrowUpRight aria-hidden className="size-3.5 opacity-40 transition-opacity group-hover/v:opacity-100" />
                </Link>
              ) : (
                <span className="inline-flex min-h-9 items-center gap-2 text-[0.9375rem]">
                  <span aria-hidden className="h-px w-4 bg-accent" />
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ul>

        <h3 className="eyebrow mt-8 text-[0.625rem] text-ink/45">Highlights</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {pkg.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[0.9375rem] leading-snug text-ink/75">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-strong" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-start gap-4">
          <ButtonLink href={packageInquiryHref(pkg.id)} variant="dark" size="lg">
            Request a Custom Quote
          </ButtonLink>
          <IllustrativeTag>Illustrative — vehicles subject to availability</IllustrativeTag>
        </div>
      </Reveal>
    </article>
  );
}
