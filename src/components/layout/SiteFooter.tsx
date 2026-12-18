import Link from "next/link";
import { brand } from "@/config/brand";
import { footerNav } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { ContactDetails } from "./ContactDetails";
import { Logo } from "./Logo";
import { SocialLinks, configuredSocials } from "./SocialLinks";

export function SiteFooter() {
  return (
    <footer className="border-t border-ivory/10 bg-ink pb-24 text-ivory lg:pb-0">
      <Container className="grid gap-14 py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm leading-relaxed text-ivory/60">{brand.description}</p>
          <p className="display mt-8 text-2xl italic text-accent">{brand.supportingLine}</p>
          {configuredSocials.length > 0 && <SocialLinks className="mt-8" />}
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 lg:col-span-3 lg:col-start-6">
          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="eyebrow mb-5 text-ivory/45">{group.title}</h2>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-10 items-center text-[0.9375rem] text-ivory/80 transition-colors duration-300 hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="eyebrow mb-5 text-ivory/45">Get in touch</h2>
          <ContactDetails />
        </div>
      </Container>

      <div className="border-t border-ivory/10">
        <Container className="flex flex-col gap-4 py-8 text-[0.8125rem] text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {brand.name}. All rights reserved.
          </p>
          {brand.demo.enabled && <p className="max-w-xl md:text-right">{brand.demo.notice}</p>}
        </Container>
      </div>
    </footer>
  );
}

/** Cached so the year is captured at prerender time and refreshed with the cache. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
