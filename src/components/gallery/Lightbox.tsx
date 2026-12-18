"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { EASE_LUXE } from "@/components/motion/Reveal";
import { useMounted } from "@/lib/useMounted";
import type { Photo } from "@/types";

export interface LightboxItem {
  photo: Photo;
  caption?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  /** Index of the open item, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
}

/** Accessible full-screen image viewer with keyboard and swipe navigation. */
export function Lightbox({ items, index, onChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const mounted = useMounted();
  const open = index !== null && items[index] !== undefined;
  const count = items.length;

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onChange((index + delta + count) % count);
    },
    [index, count, onChange],
  );
  const close = useCallback(() => onChange(null), [onChange]);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      returnFocus.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        // Keep focus within the dialog's controls.
        const controls = document.querySelectorAll<HTMLElement>("[data-lightbox] button");
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close, go]);

  if (!mounted) return null;

  const item = open ? items[index] : null;

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <m.div
          data-lightbox
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[80] flex flex-col bg-ink/97 text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            const start = touchX.current;
            const end = e.changedTouches[0]?.clientX;
            if (start !== null && end !== undefined && Math.abs(end - start) > 50) go(end < start ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="eyebrow text-ivory/60" aria-live="polite">
              {index + 1} / {count}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close image viewer"
              className="flex size-11 items-center justify-center transition-colors hover:text-accent"
            >
              <X aria-hidden className="size-6" strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <m.figure
                key={index}
                className="absolute inset-0 flex flex-col px-4 pb-6 sm:px-20"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE_LUXE }}
              >
                <div className="relative flex-1">
                  <Image
                    src={item.photo.src}
                    alt={item.photo.alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </div>
                {item.caption && (
                  <figcaption className="display pt-4 text-center text-xl italic text-ivory/80">
                    {item.caption}
                  </figcaption>
                )}
              </m.figure>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-ink/50 transition-colors hover:border-accent hover:text-accent sm:left-6"
                >
                  <ChevronLeft aria-hidden className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-ink/50 transition-colors hover:border-accent hover:text-accent sm:right-6"
                >
                  <ChevronRight aria-hidden className="size-5" />
                </button>
              </>
            )}
          </div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
