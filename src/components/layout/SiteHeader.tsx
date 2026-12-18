"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import { brand } from "@/config/brand";
import { mainNav, quoteHref } from "@/data/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { EASE_LUXE } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { useMounted } from "@/lib/useMounted";
import { ContactDetails } from "./ContactDetails";
import { Logo } from "./Logo";

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}
const useScrolled = () =>
  useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 24,
    () => false,
  );

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Header with active-link state. The pathname read is isolated in Suspense. */
export function SiteHeader() {
  return (
    <Suspense fallback={<HeaderView pathname={null} />}>
      <HeaderWithPath />
    </Suspense>
  );
}

function HeaderWithPath() {
  return <HeaderView pathname={usePathname()} />;
}

function HeaderView({ pathname }: { pathname: string | null }) {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mounted = useMounted();

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Lock scroll, close on Escape and keep focus inside the open menu.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = [
        toggleRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>("a[href], button"),
      ].filter((el): el is HTMLElement => Boolean(el));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ease-luxe",
        solid
          ? "border-b border-ivory/10 bg-ink/92 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-ink/60 to-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ivory focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div
        className={cn(
          "mx-auto flex max-w-site items-center justify-between gap-6 px-5 transition-[height] duration-500 ease-luxe sm:px-8 lg:px-12",
          scrolled ? "h-16" : "h-[var(--header-h)] lg:h-24",
        )}
      >
        <Logo onNavigate={() => setOpen(false)} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-3">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex min-h-11 items-center px-3 text-[0.8125rem] font-medium tracking-wide transition-colors duration-300",
                      "after:absolute after:inset-x-3 after:bottom-2 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-500 after:ease-luxe",
                      active
                        ? "text-ivory after:scale-x-100"
                        : "text-ivory/70 after:scale-x-0 hover:text-ivory hover:after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href={quoteHref} size="md" className="min-h-11 px-5">
              {brand.cta.primary}
            </ButtonLink>
          </div>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => (open ? close() : setOpen(true))}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-11 items-center justify-center text-ivory lg:hidden"
          >
            {open ? <X aria-hidden className="size-6" strokeWidth={1.5} /> : <Menu aria-hidden className="size-6" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {mounted &&
        createPortal(
      <AnimatePresence>
        {open && (
          <m.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_LUXE }}
            className={cn(
              "fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-ink text-ivory lg:hidden",
              scrolled ? "top-16" : "top-[var(--header-h)]",
            )}
          >
            <nav aria-label="Mobile" className="px-5 pb-10 pt-6 sm:px-8">
              <ul className="border-t border-ivory/10">
                {mainNav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <m.li
                      key={item.href}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: EASE_LUXE, delay: 0.05 + i * 0.05 }}
                      className="border-b border-ivory/10"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className="flex min-h-16 items-center justify-between"
                      >
                        <span className={cn("display text-[2rem]", active && "text-accent")}>
                          {item.label}
                        </span>
                        <span aria-hidden className="eyebrow text-ivory/35">
                          0{i + 1}
                        </span>
                      </Link>
                    </m.li>
                  );
                })}
              </ul>
              <ButtonLink
                href={quoteHref}
                onClick={() => setOpen(false)}
                size="lg"
                className="mt-8 w-full"
              >
                {brand.cta.primary}
              </ButtonLink>
              <ContactDetails className="mt-10" showHours={false} />
            </nav>
          </m.div>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </header>
  );
}
