import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "gold" | "dark" | "light" | "outline-light" | "outline-dark";
type ButtonSize = "md" | "lg";

const base =
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden px-6 text-center text-[0.8125rem] font-semibold uppercase tracking-[0.14em] sm:whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-300 ease-luxe disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  gold: "bg-accent text-ink hover:bg-ivory",
  dark: "bg-ink text-ivory hover:bg-accent hover:text-ink",
  light: "bg-ivory text-ink hover:bg-accent",
  "outline-light": "border border-ivory/35 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
  "outline-dark": "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-12 px-6",
  lg: "min-h-14 px-8",
};

export function buttonClasses(variant: ButtonVariant = "gold", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: ReactNode;
}

const isExternal = (href: unknown) =>
  typeof href === "string" && /^(https?:|mailto:|tel:)/.test(href);

/** A link styled as a button. External links open safely in a new tab. */
export function ButtonLink({
  variant = "gold",
  size = "md",
  className,
  icon,
  children,
  href,
  ...props
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const content = (
    <>
      <span>{children}</span>
      {icon ?? (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-luxe group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
        />
      )}
    </>
  );

  if (isExternal(href)) {
    const url = href as string;
    const newTab = url.startsWith("http");
    return (
      <a
        href={url}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}

interface TextLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  className?: string;
  tone?: "light" | "dark";
}

/** Understated underlined link with an arrow, for secondary actions. */
export function TextLink({ className, tone = "dark", children, ...props }: TextLinkProps) {
  return (
    <Link
      {...props}
      className={cn(
        "group/tl inline-flex min-h-11 items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.14em]",
        tone === "dark" ? "text-ink" : "text-ivory",
        className,
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-luxe group-hover/tl:bg-[length:0%_1px] group-hover/tl:bg-right-bottom">
        {children}
      </span>
      <ArrowUpRight aria-hidden className="size-4 text-accent transition-transform duration-300 group-hover/tl:-translate-y-0.5 group-hover/tl:translate-x-0.5" />
    </Link>
  );
}
