import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { brand } from "@/config/brand";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/cn";
import { defaultWhatsappGreeting, whatsappUrl } from "@/lib/whatsapp";

interface ContactDetailsProps {
  tone?: "light" | "dark";
  className?: string;
  showHours?: boolean;
}

/** Phone, WhatsApp, email, location and hours — all from brand config. */
export function ContactDetails({ tone = "light", className, showHours = true }: ContactDetailsProps) {
  const muted = tone === "light" ? "text-ivory/55" : "text-ink/55";
  const row = "flex gap-4";
  const icon = "mt-0.5 size-[1.125rem] shrink-0 text-accent";
  const link = "transition-colors duration-300 hover:text-accent";
  const location = [brand.location.address, brand.location.city, brand.location.country]
    .filter(Boolean)
    .join(", ");

  return (
    <ul className={cn("space-y-5 text-[0.9375rem]", className)}>
      <li className={row}>
        <Phone aria-hidden strokeWidth={1.5} className={icon} />
        <div>
          <p className={cn("eyebrow mb-1", muted)}>Phone</p>
          <a href={`tel:${brand.contact.phoneHref}`} className={link}>
            {brand.contact.phone}
          </a>
        </div>
      </li>
      <li className={row}>
        <WhatsappIcon className={icon} />
        <div>
          <p className={cn("eyebrow mb-1", muted)}>WhatsApp</p>
          <a
            href={whatsappUrl(defaultWhatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            {brand.cta.whatsapp}
          </a>
        </div>
      </li>
      {brand.contact.email && (
        <li className={row}>
          <Mail aria-hidden strokeWidth={1.5} className={icon} />
          <div>
            <p className={cn("eyebrow mb-1", muted)}>Email</p>
            <a href={`mailto:${brand.contact.email}`} className={link}>
              {brand.contact.email}
            </a>
          </div>
        </li>
      )}
      <li className={row}>
        <MapPin aria-hidden strokeWidth={1.5} className={icon} />
        <div>
          <p className={cn("eyebrow mb-1", muted)}>Location</p>
          {brand.location.mapsUrl ? (
            <a href={brand.location.mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
              {location}
            </a>
          ) : (
            <p>{location}</p>
          )}
        </div>
      </li>
      {showHours && (
        <li className={row}>
          <Clock aria-hidden strokeWidth={1.5} className={icon} />
          <div>
            <p className={cn("eyebrow mb-1", muted)}>Hours</p>
            <dl className="space-y-0.5">
              {brand.hours.map((h) => (
                <div key={h.days} className="flex flex-wrap gap-x-2">
                  <dt>{h.days}</dt>
                  <dd className={muted}>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </li>
      )}
    </ul>
  );
}
