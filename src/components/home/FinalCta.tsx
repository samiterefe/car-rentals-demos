import { brand } from "@/config/brand";
import { images } from "@/config/images";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import type { Photo as PhotoData } from "@/types";

interface FinalCtaProps {
  title?: string;
  description?: string;
  image?: PhotoData;
}

/** Full-bleed closing call to action, reused across pages. */
export function FinalCta({
  title = "Your Special Day Deserves an Exceptional Arrival.",
  description = "Let's find the right vehicles for your celebration.",
  image = images.wedding.coupleLandscape,
}: FinalCtaProps) {
  return (
    <section aria-labelledby="final-cta-title" className="relative isolate overflow-hidden bg-ink py-28 text-ivory sm:py-36 lg:py-44">
      <Photo photo={image} alt="" sizes="100vw" className="-z-10" imgClassName="opacity-55" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/45 to-ink/80" />
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow flex items-center justify-center gap-3 text-accent">
            <span aria-hidden className="h-px w-8 bg-current" />
            {brand.shortName}
            <span aria-hidden className="h-px w-8 bg-current" />
          </p>
          <h2 id="final-cta-title" className="display mt-7 text-[2.75rem] sm:text-6xl lg:text-7xl">
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ivory/75">{description}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href="/fleet" size="lg">
              Explore Fleet
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-light" size="lg">
              {brand.cta.contact}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
