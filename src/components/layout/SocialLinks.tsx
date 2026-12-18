import type { ComponentType, SVGProps } from "react";
import { brand } from "@/config/brand";
import { cn } from "@/lib/cn";
import {
  FacebookIcon,
  InstagramIcon,
  TelegramIcon,
  TiktokIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";

const networks: {
  key: keyof typeof brand.social;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}[] = [
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "tiktok", label: "TikTok", Icon: TiktokIcon },
  { key: "telegram", label: "Telegram", Icon: TelegramIcon },
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
];

export const configuredSocials = networks.filter((n) => brand.social[n.key]);

/** Social icons for configured networks only; renders nothing if none are set. */
export function SocialLinks({ className }: { className?: string }) {
  if (configuredSocials.length === 0) return null;
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {configuredSocials.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={brand.social[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${brand.name} on ${label}`}
            className="flex size-11 items-center justify-center border border-current/15 transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <Icon className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
