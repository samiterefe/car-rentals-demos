import { brand } from "@/config/brand";
import { images } from "@/config/images";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink py-32 text-ivory">
      <Photo photo={images.fleet.amgGtHotel} alt="" sizes="100vw" className="-z-10" imgClassName="opacity-35" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <Container>
        <p className="eyebrow text-accent">Error 404</p>
        <h1 className="display mt-6 max-w-2xl text-5xl sm:text-7xl">
          This road doesn&rsquo;t lead anywhere.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-ivory/70">
          The page you are looking for may have moved or no longer exists. Let us take you somewhere beautiful instead.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to Home
          </ButtonLink>
          <ButtonLink href="/fleet" variant="outline-light" size="lg">
            {brand.cta.exploreFleet}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
