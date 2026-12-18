"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Expand } from "lucide-react";
import { EASE_LUXE } from "@/components/motion/Reveal";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";
import type { GalleryItem } from "@/types";
import { Lightbox } from "./Lightbox";

const ALL = "All";

const shapeAspect: Record<NonNullable<GalleryItem["shape"]>, string> = {
  tall: "aspect-[3/4]",
  wide: "aspect-[3/2]",
  square: "aspect-[4/5]",
};

interface GalleryGridProps {
  items: GalleryItem[];
  categories: readonly string[];
}

/** Filterable masonry gallery with a lightbox. */
export function GalleryGrid({ items, categories }: GalleryGridProps) {
  const [category, setCategory] = useState<string>(ALL);
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(
    () => (category === ALL ? items : items.filter((i) => i.category === category)),
    [items, category],
  );
  const lightboxItems = useMemo(
    () => visible.map((i) => ({ photo: i.photo, caption: i.caption })),
    [visible],
  );

  return (
    <>
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="no-scrollbar -mx-5 mb-12 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
      >
        {[ALL, ...categories].map((c) => {
          const on = c === category;
          const count = c === ALL ? items.length : items.filter((i) => i.category === c).length;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setCategory(c)}
              className={cn(
                "flex min-h-11 shrink-0 items-center gap-2 border px-5 text-[0.8125rem] tracking-wide transition-colors duration-300",
                on ? "border-ink bg-ink text-ivory" : "border-ink/15 text-ink/70 hover:border-ink/50 hover:text-ink",
              )}
            >
              {c}
              <span className={cn("text-[0.6875rem]", on ? "text-accent" : "text-ink/35")}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photos
      </p>

      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((item, i) => (
            <m.li
              key={item.id}
              className="mb-4 break-inside-avoid lg:mb-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.6, ease: EASE_LUXE, delay: Math.min(i, 8) * 0.03 }}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className={cn(
                  "group relative block w-full overflow-hidden text-left",
                  shapeAspect[item.shape ?? "square"],
                )}
                aria-label={`Open photo: ${item.caption}`}
              >
                <Photo
                  photo={item.photo}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  imgClassName="transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/75 via-ink/0 to-ink/0 p-5 text-ivory opacity-100 transition-opacity duration-500 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <span className="eyebrow text-[0.625rem] text-accent">{item.category}</span>
                  <span className="display mt-1 text-xl">{item.caption}</span>
                </span>
                <span className="absolute right-4 top-4 flex size-9 items-center justify-center bg-ink/50 text-ivory opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
                  <Expand aria-hidden className="size-4" />
                </span>
              </button>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      <Lightbox items={lightboxItems} index={open} onChange={setOpen} />
    </>
  );
}
