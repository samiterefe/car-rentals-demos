import { galleryItems, galleryPreviewIds } from "@/data/gallery";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import type { GalleryItem } from "@/types";

/** Grid placement for each preview slot (12-col desktop, 2-col mobile). */
const slots = [
  "col-span-2 aspect-[3/2] lg:col-span-5 lg:row-span-2 lg:aspect-auto",
  "row-span-2 lg:col-span-3 lg:row-span-2",
  "aspect-square lg:col-span-4 lg:aspect-auto",
  "aspect-square lg:col-span-4 lg:aspect-auto",
  "col-span-2 aspect-[3/2] lg:col-span-7 lg:aspect-auto",
  "col-span-2 aspect-[3/2] lg:col-span-5 lg:aspect-auto",
];

export function GalleryPreview() {
  const items = galleryPreviewIds
    .map((id) => galleryItems.find((g) => g.id === id))
    .filter((g): g is GalleryItem => Boolean(g));

  return (
    <Section tone="ivory" labelledBy="gallery-title">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="gallery-title"
          eyebrow="The Wedding Experience"
          title="Moments worth arriving for."
          description="Elegant vehicles, beautiful details and the atmosphere of the day — a glimpse of the experience we help create."
        />
        <Reveal className="shrink-0">
          <ButtonLink href="/gallery" variant="outline-dark">
            View Wedding Gallery
          </ButtonLink>
        </Reveal>
      </div>

      <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-20 lg:auto-rows-[15rem] lg:grid-cols-12 xl:auto-rows-[17rem]">
        {items.map((item, i) => (
          <Reveal as="li" key={item.id} delay={(i % 3) * 0.08} className={cn("relative overflow-hidden", slots[i])}>
            <figure className="group size-full">
              <Photo
                photo={item.photo}
                sizes="(min-width: 1024px) 40vw, 50vw"
                imgClassName="transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.05]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 pt-12 text-ivory sm:p-5 sm:pt-16">
                <span className="display text-lg sm:text-xl">{item.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
