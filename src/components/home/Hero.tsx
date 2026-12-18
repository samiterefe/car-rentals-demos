import { ArrowDown, MapPin } from "lucide-react";
import { brand } from "@/config/brand";
import { images } from "@/config/images";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";

/** Splits the last word off so it can be set in italic champagne. */
function splitTitle(title: string) {
  const i = title.trimEnd().lastIndexOf(" ");
  return i === -1 ? ["", title] : [title.slice(0, i), title.slice(i + 1)];
}

export function Hero() {
  const [lead, last] = splitTitle(brand.hero.title);
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-ivory"
    >
      <Photo
        photo={images.fleet.clsStudio}
        alt=""
        sizes="100vw"
        preload
        quality={80}
        className="-z-10"
        imgClassName="animate-hero-zoom object-[72%_55%] sm:object-[65%_55%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/10 to-ink/40" />

      <Container className="pb-28 pt-40 sm:pb-32 lg:pb-36">
        <div className="max-w-3xl">
          <Reveal delay={0.15}>
            <p className="eyebrow flex items-center gap-3 text-accent">
              <span aria-hidden className="h-px w-10 bg-current" />
              {brand.hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <h1 id="hero-title" className="display mt-7 text-[3.25rem] sm:text-7xl lg:text-[6.25rem]">
              {lead} <em className="font-normal text-accent">{last}</em>
            </h1>
          </Reveal>
          <Reveal delay={0.45}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">
              {brand.hero.description}
            </p>
          </Reveal>
          <Reveal delay={0.6} className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href="/fleet" size="lg">
              {brand.cta.exploreFleet}
            </ButtonLink>
            <ButtonLink href="/packages" variant="outline-light" size="lg">
              {brand.cta.planConvoy}
            </ButtonLink>
          </Reveal>
        </div>
      </Container>

      <Container className="absolute inset-x-0 bottom-0 hidden pb-8 sm:block">
        <div className="flex items-center justify-between border-t border-ivory/15 pt-6 text-[0.8125rem] text-ivory/60">
          <p className="flex items-center gap-2">
            <MapPin aria-hidden className="size-4 text-accent" strokeWidth={1.5} />
            {brand.location.city}, {brand.location.country}
          </p>
          <a href="#story" className="flex min-h-11 items-center gap-2 transition-colors hover:text-ivory">
            Scroll to discover
            <ArrowDown aria-hidden className="size-4 animate-bounce text-accent" strokeWidth={1.5} />
          </a>
        </div>
      </Container>
      <p className="absolute bottom-6 left-5 flex items-center gap-2 text-[0.8125rem] text-ivory/60 sm:hidden">
        <MapPin aria-hidden className="size-4 text-accent" strokeWidth={1.5} />
        {brand.location.city}, {brand.location.country}
      </p>
    </section>
  );
}
