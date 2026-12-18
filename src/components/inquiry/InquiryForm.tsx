"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check, CircleAlert, Copy, Info, PencilLine } from "lucide-react";
import { brand } from "@/config/brand";
import { EASE_LUXE } from "@/components/motion/Reveal";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/cn";
import { useMounted } from "@/lib/useMounted";
import { buildInquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { Field, SelectInput, TextArea, TextInput, describedBy } from "./fields";

export interface SelectionGroup {
  label: string;
  options: string[];
}

interface InquiryFormProps {
  /** Fixed selection (e.g. on a vehicle page) — shown read-only. */
  fixedSelection?: string;
  /** Choices for the "vehicle or package" select (contact page). */
  selectionGroups?: SelectionGroup[];
  defaultSelection?: string;
  defaultRentalType?: string;
  showEmail?: boolean;
  submitLabel?: string;
  className?: string;
}

interface Values {
  name: string;
  phone: string;
  email: string;
  rentalType: string;
  date: string;
  selection: string;
  message: string;
}

type Errors = Partial<Record<keyof Values, string>>;

/** Local calendar date as YYYY-MM-DD. */
function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function validate(v: Values, showEmail: boolean): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone.trim()) errors.phone = "Please enter a phone number so we can reach you.";
  else if (!/^[+\d\s()-]+$/.test(v.phone) || digits.length < 9 || digits.length > 15)
    errors.phone = "Please enter a valid phone number, e.g. +251 9XX XXX XXX.";
  if (showEmail && v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    errors.email = "Please check the email address format.";
  if (!v.rentalType) errors.rentalType = "Please choose a rental type.";
  if (!v.date) errors.date = "Please choose your event or rental date.";
  else if (v.date < todayISO()) errors.date = "Please choose a date that is today or later.";
  return errors;
}

const fieldOrder: (keyof Values)[] = ["name", "phone", "email", "rentalType", "date", "selection", "message"];

export function InquiryForm({
  fixedSelection,
  selectionGroups,
  defaultSelection = "",
  defaultRentalType = "",
  showEmail = false,
  submitLabel = "Send Inquiry via WhatsApp",
  className,
}: InquiryFormProps) {
  const uid = useId();
  const id = (name: keyof Values) => `${uid}-${name}`;
  const formRef = useRef<HTMLFormElement>(null);
  const mounted = useMounted();

  const [values, setValues] = useState<Values>({
    name: "",
    phone: "",
    email: "",
    rentalType: defaultRentalType,
    date: "",
    selection: fixedSelection ?? defaultSelection,
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [sent, setSent] = useState<{ text: string; url: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const set = (name: keyof Values) => (e: { target: { value: string } }) => {
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    if (attempted) setErrors(validate(next, showEmail));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    const found = validate(values, showEmail);
    setErrors(found);
    const firstInvalid = fieldOrder.find((k) => found[k]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(firstInvalid))}`)?.focus();
      return;
    }

    const text = buildInquiryMessage({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: showEmail ? values.email.trim() || undefined : undefined,
      rentalType: values.rentalType,
      date: values.date,
      selection: values.selection || undefined,
      message: values.message.trim() || undefined,
    });
    const url = whatsappUrl(text);
    setSent({ text, url });
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
  };

  const copy = async () => {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <m.div
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_LUXE }}
            role="status"
            className="border border-ink/10 bg-paper p-6 sm:p-8"
          >
            <span className="flex size-12 items-center justify-center bg-ink text-accent">
              <Check aria-hidden className="size-5" />
            </span>
            <h3 className="display mt-6 text-3xl">Your inquiry is ready to send</h3>
            <p className="mt-3 leading-relaxed text-ink/65">
              We opened WhatsApp with your message. Press <strong>send</strong> in WhatsApp to deliver it to our team.
            </p>
            <p className="mt-4 flex gap-2 bg-ivory p-4 text-[0.875rem] leading-relaxed text-ink/70">
              <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-strong" />
              This is a request, not a confirmed booking. Availability, details and pricing are confirmed directly with you.
            </p>

            <details className="mt-6 text-[0.875rem]">
              <summary className="cursor-pointer font-semibold">Preview message</summary>
              <pre className="mt-3 whitespace-pre-wrap border-l-2 border-accent bg-ivory p-4 font-sans text-ink/75">{sent.text}</pre>
            </details>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={sent.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("dark", "md", "sm:flex-1")}
              >
                <WhatsappIcon className="size-4" /> Open WhatsApp again
              </a>
              <button type="button" onClick={copy} className={buttonClasses("outline-dark", "md")}>
                <Copy aria-hidden className="size-4" /> {copied ? "Copied" : "Copy message"}
              </button>
              <button
                type="button"
                onClick={() => setSent(null)}
                className={buttonClasses("outline-dark", "md")}
              >
                <PencilLine aria-hidden className="size-4" /> Edit
              </button>
            </div>
            <p className="mt-5 text-[0.8125rem] text-ink/50">
              Prefer to call?{" "}
              <a href={`tel:${brand.contact.phoneHref}`} className="underline underline-offset-4 hover:text-ink">
                {brand.contact.phone}
              </a>
            </p>
          </m.div>
        ) : (
          <m.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
            aria-describedby={`${uid}-note`}
          >
            {attempted && errorCount > 0 && (
              <div role="alert" className="flex gap-3 border border-red-700/30 bg-red-50 p-4 text-[0.875rem] text-red-800">
                <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
                <p>
                  Please check {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`} before sending.
                </p>
              </div>
            )}

            {fixedSelection && (
              <div className="border-l-2 border-accent bg-ivory px-4 py-3">
                <p className="eyebrow text-[0.625rem] text-ink/50">Your selection</p>
                <p className="display mt-1 text-xl">{fixedSelection}</p>
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <Field id={id("name")} label="Full name" required error={errors.name}>
                <TextInput
                  id={id("name")}
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={set("name")}
                  aria-invalid={!!errors.name}
                  aria-describedby={describedBy(id("name"), errors.name)}
                  aria-required
                />
              </Field>
              <Field id={id("phone")} label="Phone number" required error={errors.phone}>
                <TextInput
                  id={id("phone")}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+251 9XX XXX XXX"
                  value={values.phone}
                  onChange={set("phone")}
                  aria-invalid={!!errors.phone}
                  aria-describedby={describedBy(id("phone"), errors.phone)}
                  aria-required
                />
              </Field>
            </div>

            {showEmail && (
              <Field id={id("email")} label="Email" error={errors.email}>
                <TextInput
                  id={id("email")}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={set("email")}
                  aria-invalid={!!errors.email}
                  aria-describedby={describedBy(id("email"), errors.email)}
                />
              </Field>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <Field id={id("rentalType")} label="Rental type" required error={errors.rentalType}>
                <SelectInput
                  id={id("rentalType")}
                  name="rentalType"
                  value={values.rentalType}
                  onChange={set("rentalType")}
                  aria-invalid={!!errors.rentalType}
                  aria-describedby={describedBy(id("rentalType"), errors.rentalType)}
                  aria-required
                  className={cn(!values.rentalType && "text-ink/45")}
                >
                  <option value="">Select…</option>
                  {brand.inquiry.rentalTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </SelectInput>
              </Field>
              <Field id={id("date")} label="Event or rental date" required error={errors.date}>
                <TextInput
                  id={id("date")}
                  name="date"
                  type="date"
                  min={mounted ? todayISO() : undefined}
                  value={values.date}
                  onChange={set("date")}
                  aria-invalid={!!errors.date}
                  aria-describedby={describedBy(id("date"), errors.date)}
                  aria-required
                />
              </Field>
            </div>

            {!fixedSelection && selectionGroups && (
              <Field id={id("selection")} label="Preferred vehicle or package">
                <SelectInput
                  id={id("selection")}
                  name="selection"
                  value={values.selection}
                  onChange={set("selection")}
                  className={cn(!values.selection && "text-ink/45")}
                >
                  <option value="">Not sure yet — please advise</option>
                  {selectionGroups.map((g) => (
                    <optgroup key={g.label} label={g.label}>
                      {g.options.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </SelectInput>
              </Field>
            )}

            <Field
              id={id("message")}
              label="Additional details"
              hint="Venues, timings, number of vehicles, colours or décor ideas."
            >
              <TextArea
                id={id("message")}
                name="message"
                rows={4}
                value={values.message}
                onChange={set("message")}
                aria-describedby={describedBy(id("message"), undefined, "hint")}
              />
            </Field>

            <div className="space-y-4 pt-2">
              <button type="submit" className={buttonClasses("dark", "lg", "w-full")}>
                <WhatsappIcon className="size-[1.125rem]" />
                {submitLabel}
              </button>
              <p id={`${uid}-note`} className="flex gap-2 text-[0.8125rem] leading-relaxed text-ink/50">
                <Info aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                Sending opens WhatsApp with your details pre-filled. This is an inquiry only — nothing is booked until our team confirms with you.
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
