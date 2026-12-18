"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { brand } from "@/config/brand";
import { cn } from "@/lib/cn";
import type { Photo as PhotoData } from "@/types";

interface PhotoProps extends Omit<ImageProps, "src" | "alt" | "fill"> {
  photo: PhotoData;
  /** Overrides the registry alt text; pass "" for decorative images. */
  alt?: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Fills its (relatively positioned) parent with an optimised image.
 * Falls back to a branded monogram panel if the image fails to load.
 */
export function Photo({ photo, alt, sizes, className, imgClassName, ...props }: PhotoProps) {
  const [failed, setFailed] = useState(false);
  const isStatic = typeof photo.src !== "string";

  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-surface", className)}>
      {failed ? (
        <div
          role="img"
          aria-label={alt ?? photo.alt}
          className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#2a2a2a,var(--color-ink))]"
        >
          <span className="display text-4xl text-accent/70">{brand.monogram}</span>
        </div>
      ) : (
        <Image
          src={photo.src}
          alt={alt ?? photo.alt}
          fill
          sizes={sizes}
          placeholder={isStatic ? "blur" : "empty"}
          onError={() => setFailed(true)}
          className={cn("object-cover", imgClassName)}
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
          {...props}
        />
      )}
    </div>
  );
}
