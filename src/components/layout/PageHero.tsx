import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import type { Photo as PhotoData } from "@/types";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image: PhotoData;
  children?: ReactNode;
}

/** Editorial banner used at the top of inner pages. */
export function PageHero({ eyebrow, title, description, image, children }: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden bg-ink pb-16 pt-36 text-ivory sm:min-h-[62vh] lg:pb-24">
      <Photo
        photo={image}
        alt=""
        sizes="100vw"
        preload
        className="-z-10"
        imgClassName="animate-hero-zoom opacity-70"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
      <Container>
        <Reveal className="max-w-3xl">
          <p className="eyebrow mb-6 flex items-center gap-3 text-accent">
            <span aria-hidden className="h-px w-8 bg-current" />
            {eyebrow}
          </p>
          <h1 className="display text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
          {description && (
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">
              {description}
            </p>
          )}
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
