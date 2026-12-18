import { MessageCircle } from "lucide-react";
import { brand } from "@/config/brand";
import { images } from "@/config/images";
import { PageHero } from "@/components/layout/PageHero";
import { ContactDetails } from "@/components/layout/ContactDetails";
import { SocialLinks, configuredSocials } from "@/components/layout/SocialLinks";
import { ContactInquiry } from "@/components/inquiry/ContactInquiry";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { Reveal } from "@/components/motion/Reveal";
import { defaultWhatsappGreeting, whatsappUrl } from "@/lib/whatsapp";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Request a Quote",
  description:
    "Request a quote for wedding cars or a wedding convoy. Send your date and details on WhatsApp, or call us directly.",
  path: "/contact",
  image: images.wedding.handsRingsBouquet,
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's plan your arrival."
        description="Tell us about your date, venues and the vehicles you love. We reply personally to confirm availability and prepare a quote."
        image={images.wedding.handsRingsBouquet}
      />

      <section className="bg-ivory py-16 sm:py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div id="inquiry" className="scroll-mt-24 lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-accent-strong">Request a Quote</p>
              <h2 className="display mt-3 text-4xl sm:text-5xl">Send us your inquiry</h2>
              <p className="mt-4 mb-10 max-w-xl text-ink/60">
                Complete the form and we will open WhatsApp with your message ready to send. Fields marked * are required.
              </p>
            </Reveal>
            <div className="border border-ink/10 bg-paper p-6 sm:p-10">
              <ContactInquiry />
            </div>
          </div>

          <aside aria-labelledby="contact-info-title" className="lg:col-span-4 lg:col-start-9">
            <div className="bg-ink p-8 text-ivory sm:p-10 lg:sticky lg:top-28">
              <h2 id="contact-info-title" className="display text-3xl">
                Contact details
              </h2>
              <ContactDetails className="mt-8" />
              {configuredSocials.length > 0 && (
                <div className="mt-10 border-t border-ivory/10 pt-8">
                  <p className="eyebrow mb-4 text-ivory/45">Follow us</p>
                  <SocialLinks />
                </div>
              )}
              <div className="mt-10 border-t border-ivory/10 pt-8">
                <p className="flex items-center gap-2 text-[0.9375rem] text-ivory/70">
                  <MessageCircle aria-hidden className="size-4 text-accent" strokeWidth={1.5} />
                  Have a quick question?
                </p>
                <ButtonLink
                  href={whatsappUrl(defaultWhatsappGreeting)}
                  variant="outline-light"
                  className="mt-4 w-full"
                  icon={<WhatsappIcon className="size-4" />}
                >
                  {brand.cta.whatsapp}
                </ButtonLink>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      {brand.location.mapsEmbedUrl && (
        <section aria-label="Map" className="bg-ivory pb-20">
          <Container>
            <div className="relative aspect-[16/9] overflow-hidden border border-ink/10 sm:aspect-[21/9]">
              <iframe
                src={brand.location.mapsEmbedUrl}
                title={`Map showing the location of ${brand.name}`}
                className="absolute inset-0 size-full grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
