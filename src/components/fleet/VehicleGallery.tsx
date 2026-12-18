"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";
import type { Photo as PhotoData } from "@/types";

/** Main vehicle image with thumbnails; opens a lightbox on click. */
export function VehicleGallery({ images, name }: { images: PhotoData[]; name: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const current = images[active] ?? images[0];
  if (!current) return null;

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(active)}
        aria-label={`View ${name} photo ${active + 1} full screen`}
        className="group relative block aspect-[4/3] w-full overflow-hidden bg-surface"
      >
        <Photo
          key={active}
          photo={current}
          sizes="(min-width: 1024px) 58vw, 100vw"
          preload={active === 0}
          imgClassName="transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-4 right-4 flex items-center gap-2 bg-ink/60 px-3 py-2 text-[0.75rem] uppercase tracking-[0.14em] text-ivory backdrop-blur">
          <Expand aria-hidden className="size-3.5" /> Enlarge
        </span>
      </button>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((img, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-current={i === active ? "true" : undefined}
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden outline-offset-2 transition-opacity duration-300",
                  i === active ? "ring-1 ring-accent ring-offset-2 ring-offset-ivory" : "opacity-60 hover:opacity-100",
                )}
              >
                <Photo photo={img} alt="" sizes="160px" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox
        items={images.map((photo) => ({ photo }))}
        index={open}
        onChange={(i) => {
          setOpen(i);
          if (i !== null) setActive(i);
        }}
      />
    </div>
  );
}
