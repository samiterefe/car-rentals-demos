import { brand } from "@/config/brand";

export interface InquiryDetails {
  name: string;
  phone: string;
  email?: string;
  rentalType: string;
  date?: string;
  selection?: string;
  message?: string;
}

/** Formats an ISO date (YYYY-MM-DD) for humans without timezone drift. */
export function formatInquiryDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat(brand.locale.language, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Builds the plain-text inquiry message sent through WhatsApp. */
export function buildInquiryMessage(details: InquiryDetails): string {
  const lines = [
    `Hello ${brand.name}, I would like to request a quote.`,
    "",
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
  ];
  if (details.email) lines.push(`Email: ${details.email}`);
  lines.push(`Rental type: ${details.rentalType}`);
  if (details.date) lines.push(`Preferred date: ${formatInquiryDate(details.date)}`);
  if (details.selection) lines.push(`Vehicle / package: ${details.selection}`);
  if (details.message) lines.push("", `Details: ${details.message}`);
  lines.push("", brand.inquiry.disclaimer);
  return lines.join("\n");
}

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${brand.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** A short, friendly opener for generic "Chat on WhatsApp" links. */
export const defaultWhatsappGreeting = `Hello ${brand.name}, I'd like to ask about your wedding cars.`;
