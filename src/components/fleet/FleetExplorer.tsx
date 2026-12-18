"use client";

import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, m } from "motion/react";
import { RotateCcw, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { brand } from "@/config/brand";
import { EASE_LUXE } from "@/components/motion/Reveal";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { fleetFacets, formatSeats } from "@/lib/fleet";
import type { Vehicle } from "@/types";
import { VehicleCard } from "./VehicleCard";

type SortKey = "featured" | "name" | "seats" | "newest";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Recommended" },
  { value: "name", label: "Name (A–Z)" },
  { value: "seats", label: "Most seats" },
  { value: "newest", label: "Newest model year" },
];

interface Filters {
  query: string;
  categories: string[];
  transmissions: string[];
  seats: number[];
  sort: SortKey;
}

const emptyFilters: Filters = {
  query: "",
  categories: [],
  transmissions: [],
  seats: [],
  sort: "featured",
};

const toggle = <T,>(list: T[], value: T) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

function applyFilters(vehicles: Vehicle[], f: Filters): Vehicle[] {
  const q = f.query.trim().toLowerCase();
  const result = vehicles.filter((v) => {
    if (q && !`${v.name} ${v.brand} ${v.model} ${v.category}`.toLowerCase().includes(q)) return false;
    if (f.categories.length && !f.categories.includes(v.category)) return false;
    if (f.transmissions.length && !f.transmissions.includes(v.transmission)) return false;
    if (f.seats.length && !f.seats.includes(v.seats)) return false;
    return true;
  });
  const sorters: Record<SortKey, (a: Vehicle, b: Vehicle) => number> = {
    featured: (a, b) => a.sortOrder - b.sortOrder,
    name: (a, b) => a.name.localeCompare(b.name),
    seats: (a, b) => b.seats - a.seats || a.sortOrder - b.sortOrder,
    newest: (a, b) => (b.year ?? 0) - (a.year ?? 0) || a.sortOrder - b.sortOrder,
  };
  return result.sort(sorters[f.sort]);
}

export function FleetExplorer({ vehicles }: { vehicles: Vehicle[] }) {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const results = useMemo(() => applyFilters(vehicles, filters), [vehicles, filters]);
  const activeCount = filters.categories.length + filters.transmissions.length + filters.seats.length;
  const isFiltered = activeCount > 0 || filters.query.trim() !== "";
  const clear = () => setFilters((f) => ({ ...emptyFilters, sort: f.sort }));

  const searchId = useId();
  const sortId = useId();

  const countWhere = (match: (v: Vehicle) => boolean) => vehicles.filter(match).length;

  const filterGroups = (
    <div className="space-y-9">
      <FilterGroup
        legend="Category"
        options={fleetFacets.categories.map((c) => ({
          value: c,
          label: c,
          count: countWhere((v) => v.category === c),
        }))}
        selected={filters.categories}
        onToggle={(v) => setFilters((f) => ({ ...f, categories: toggle(f.categories, v) }))}
      />
      <FilterGroup
        legend="Transmission"
        options={fleetFacets.transmissions.map((t) => ({
          value: t,
          label: t,
          count: countWhere((v) => v.transmission === t),
        }))}
        selected={filters.transmissions}
        onToggle={(v) => setFilters((f) => ({ ...f, transmissions: toggle(f.transmissions, v) }))}
      />
      <FilterGroup
        legend="Seating capacity"
        options={fleetFacets.seats.map((s) => ({
          value: String(s),
          label: formatSeats(s),
          count: countWhere((v) => v.seats === s),
        }))}
        selected={filters.seats.map(String)}
        onToggle={(v) => setFilters((f) => ({ ...f, seats: toggle(f.seats, Number(v)) }))}
      />
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Desktop filters */}
      <aside aria-label="Filter vehicles" className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-28">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="eyebrow text-ink/50">Refine</h2>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={clear}
                className="flex min-h-11 items-center gap-1.5 text-[0.8125rem] text-ink/60 underline-offset-4 hover:text-ink hover:underline"
              >
                <RotateCcw aria-hidden className="size-3.5" /> Clear filters
              </button>
            )}
          </div>
          {filterGroups}
        </div>
      </aside>

      <div className="lg:col-span-9">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-ink/10 pb-6 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor={searchId} className="sr-only">
              Search vehicles by name
            </label>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink/40" />
            <input
              id={searchId}
              type="search"
              value={filters.query}
              onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
              placeholder="Search by name, e.g. Bentley"
              autoComplete="off"
              className="h-12 w-full border border-ink/15 bg-paper pl-11 pr-4 text-[0.9375rem] outline-none transition-colors placeholder:text-ink/40 focus:border-ink"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-haspopup="dialog"
              className="flex h-12 flex-1 items-center justify-center gap-2 border border-ink/15 bg-paper px-4 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] lg:hidden"
            >
              <SlidersHorizontal aria-hidden className="size-4" />
              Filters{activeCount > 0 && <span className="text-accent-strong">({activeCount})</span>}
            </button>
            <div className="relative flex-1 sm:flex-none">
              <label htmlFor={sortId} className="sr-only">
                Sort vehicles
              </label>
              <select
                id={sortId}
                value={filters.sort}
                onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value as SortKey }))}
                className="h-12 w-full cursor-pointer appearance-none border border-ink/15 bg-paper pl-4 pr-10 text-[0.875rem] outline-none focus:border-ink sm:w-56"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    Sort: {o.label}
                  </option>
                ))}
              </select>
              <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-2 -translate-y-3/4 rotate-45 border-b border-r border-ink/60" />
            </div>
          </div>
        </div>

        <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 py-4">
          <p aria-live="polite" className="text-[0.875rem] text-ink/60">
            Showing <strong className="font-semibold text-ink">{results.length}</strong> of {vehicles.length} vehicles
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={clear}
              className="flex min-h-11 items-center gap-1.5 text-[0.8125rem] text-ink/60 underline-offset-4 hover:text-ink hover:underline"
            >
              <RotateCcw aria-hidden className="size-3.5" /> Clear all
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {results.map((v) => (
                <m.li
                  key={v.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.5, ease: EASE_LUXE }}
                >
                  <VehicleCard
                    vehicle={v}
                    headingLevel="h2"
                    sizes="(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw"
                  />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <EmptyState onClear={clear} />
        )}
      </div>

      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onClear={clear}
        resultCount={results.length}
        activeCount={activeCount}
      >
        {filterGroups}
      </FilterDrawer>
    </div>
  );
}

interface FilterGroupProps {
  legend: string;
  options: { value: string; label: string; count: number }[];
  selected: string[];
  onToggle: (value: string) => void;
}

function FilterGroup({ legend, options, selected, onToggle }: FilterGroupProps) {
  return (
    <fieldset>
      <legend className="mb-4 text-[0.9375rem] font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o.value);
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(o.value)}
              className={cn(
                "flex min-h-11 items-center gap-2 border px-4 text-[0.8125rem] transition-colors duration-300",
                on
                  ? "border-ink bg-ink text-ivory"
                  : "border-ink/15 bg-paper text-ink/75 hover:border-ink/50 hover:text-ink",
              )}
            >
              {o.label}
              <span className={cn("text-[0.6875rem]", on ? "text-accent" : "text-ink/35")}>{o.count}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center border border-dashed border-ink/15 bg-paper px-6 py-20 text-center">
      <SearchX aria-hidden strokeWidth={1.25} className="size-10 text-accent-strong" />
      <h2 className="display mt-6 text-3xl">No vehicles match your filters</h2>
      <p className="mt-3 max-w-md text-ink/60">
        Try removing a filter or searching for a different name. Looking for something specific? We are happy to help.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onClear} className={buttonClasses("dark")}>
          Clear filters
        </button>
        <Link href="/contact#inquiry" className={buttonClasses("outline-dark")}>
          {brand.cta.contact}
        </Link>
      </div>
    </div>
  );
}

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  onClear: () => void;
  resultCount: number;
  activeCount: number;
  children: ReactNode;
}

function FilterDrawer({ open, onClose, onClear, resultCount, activeCount, children }: FilterDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <m.div
            aria-hidden
            onClick={onClose}
            className="absolute inset-0 bg-ink/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <m.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filter vehicles"
            tabIndex={-1}
            className="absolute inset-x-0 bottom-0 flex max-h-[85svh] flex-col bg-ivory outline-none"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.45, ease: EASE_LUXE }}
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
              <h2 className="display text-2xl">Filters</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close filters"
                className="flex size-11 items-center justify-center"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6">{children}</div>
            <div className="grid grid-cols-2 gap-3 border-t border-ink/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={onClear}
                disabled={activeCount === 0}
                className={buttonClasses("outline-dark")}
              >
                Clear
              </button>
              <button type="button" onClick={onClose} className={buttonClasses("dark")}>
                Show {resultCount}
              </button>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
