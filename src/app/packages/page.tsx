import { Check } from "lucide-react";
import { images } from "@/config/images";
import { customConvoy, packages, packagesNote } from "@/data/packages";
import { PageHero } from "@/components/layout/PageHero";
import { PackageFeature } from "@/components/packages/PackageFeature";
import { FinalCta } from "@/components/home/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Wedding Packages",
  description:
    "Explore wedding car package ideas — from a single elegant bridal car to a full luxury convoy — and request a custom quote for your date.",
  path: "/packages",
  image: images.fleet.rollsWraith,
});

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Wedding Packages"
        title="Plan your wedding convoy."
        description="Three starting points for a beautiful arrival. Choose the one closest to your vision and we will tailor every detail."
        image={images.wedding.ceremonyAisle}
      >
        <nav aria-label="Packages" className="mt-10 flex flex-wrap gap-2">
          {packages.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="inline-flex min-h-11 items-center border border-ivory/25 px-5 text-[0.8125rem] tracking-wide transition-colors hover:border-accent hover:text-accent"
            >
              {p.name}
            </a>
          ))}
        </nav>
      </PageHero>

      <section aria-label="Package details" className="bg-ivory py-20 sm:py-24 lg:py-32">
        <Container>
          <Reveal className="mx-auto mb-20 flex max-w-3xl flex-col items-center gap-3 text-center lg:mb-28">
            <IllustrativeTag>Illustrative packages</IllustrativeTag>
            <p className="text-ink/60">{packagesNote}</p>
          </Reveal>
          <div className="space-y-28 lg:space-y-40">
            {packages.map((pkg, i) => (
              <PackageFeature key={pkg.id} pkg={pkg} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <section id="custom" aria-labelledby="custom-title" className="bg-ink py-20 text-ivory sm:py-24 lg:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-3 text-accent">
              <span aria-hidden className="h-px w-8 bg-current" />
              Custom Arrangements
            </p>
            <h2 id="custom-title" className="display mt-5 text-5xl sm:text-6xl">
              {customConvoy.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/70">{customConvoy.description}</p>
            <ul className="mt-8 space-y-3">
              {customConvoy.points.map((p) => (
                <li key={p} className="flex gap-3 text-ivory/85">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact?package=custom#inquiry" size="lg">
                Request a Custom Quote
              </ButtonLink>
              <ButtonLink href="/fleet" variant="outline-light" size="lg">
                Browse the Fleet
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-4 lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Photo photo={images.fleet.rangeRoverSport} sizes="(min-width: 1024px) 20vw, 50vw" />
            </div>
            <div className="relative mt-12 aspect-[3/4] overflow-hidden">
              <Photo photo={images.fleet.bmw7Coast} sizes="(min-width: 1024px) 20vw, 50vw" />
            </div>
          </Reveal>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
