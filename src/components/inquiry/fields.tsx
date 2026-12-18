import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const control =
  "w-full border bg-paper px-4 text-[0.9375rem] text-ink outline-none transition-colors duration-300 placeholder:text-ink/35 focus:border-ink aria-[invalid=true]:border-red-700";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

/** Label + control + hint/error wiring for accessible form fields. */
export function Field({ id, label, required, error, hint, children, className }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink/70">
        <span>
          {label}
          {required && <span aria-hidden className="text-accent-strong"> *</span>}
        </span>
        {!required && <span className="text-[0.6875rem] font-normal normal-case tracking-normal text-ink/40">Optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-[0.8125rem] text-red-700">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-[0.8125rem] text-ink/45">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function describedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(control, "h-12 border-ink/15", className)} />;
}

export function TextArea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(control, "min-h-32 resize-y border-ink/15 py-3 leading-relaxed", className)} />;
}

export function SelectInput({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={cn(control, "h-12 cursor-pointer appearance-none border-ink/15 pr-10", className)}>
        {children}
      </select>
      <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-2 -translate-y-3/4 rotate-45 border-b border-r border-ink/60" />
    </div>
  );
}
