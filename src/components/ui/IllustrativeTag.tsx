import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/cn";

/** Small label marking demo or example content as illustrative. */
export function IllustrativeTag({
  children = "Illustrative example",
  tone = "dark",
  className,
}: {
  children?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.16em]",
        tone === "dark" ? "text-ink/50" : "text-ivory/55",
        className,
      )}
    >
      <Info aria-hidden className="size-3.5" />
      {children}
    </span>
  );
}
