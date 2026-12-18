import { brand } from "@/config/brand";
import { quoteHref } from "@/data/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/cn";
import { defaultWhatsappGreeting, whatsappUrl } from "@/lib/whatsapp";
import Link from "next/link";

/** Sticky two-button inquiry bar shown on small screens only. */
export function MobileInquiryBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ivory/10 bg-ink/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <a
          href={whatsappUrl(defaultWhatsappGreeting)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={brand.cta.whatsapp}
          className={cn(buttonClasses("outline-light"), "px-4")}
        >
          <WhatsappIcon className="size-5" />
        </a>
        <Link href={quoteHref} className={buttonClasses("gold")}>
          {brand.cta.primary}
        </Link>
      </div>
    </div>
  );
}
