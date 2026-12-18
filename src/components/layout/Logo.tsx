import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";
import { cn } from "@/lib/cn";

interface LogoProps {
  className?: string;
  onNavigate?: () => void;
}

/** Brand lock-up. Uses the configured logo image, or a typographic wordmark. */
export function Logo({ className, onNavigate }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label={`${brand.name} — home`}
      className={cn("group inline-flex min-h-11 items-center gap-3 text-ivory", className)}
    >
      {brand.logo.src ? (
        <Image
          src={brand.logo.src}
          alt=""
          width={brand.logo.width}
          height={brand.logo.height}
          className="h-10 w-auto"
          preload
        />
      ) : (
        <>
          <span
            aria-hidden
            className="display flex size-10 shrink-0 items-center justify-center border border-accent/60 text-lg text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-ink"
          >
            {brand.monogram}
          </span>
          <span aria-hidden className="flex flex-col whitespace-nowrap leading-none">
            <span className="display text-[1.15rem] tracking-[0.01em] min-[360px]:text-[1.3rem]">{brand.shortName}</span>
            <span className="eyebrow mt-1 text-[0.5625rem] text-ivory/55">
              Rental · {brand.location.city}
            </span>
          </span>
        </>
      )}
    </Link>
  );
}
