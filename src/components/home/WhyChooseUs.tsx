import { images } from "@/config/images";
import { valuePoints } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="bg-paper py-20 sm:py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="why-title"
            eyebrow="Why Couples Choose Us"
            title="Every detail, considered."
            description="From the first message to the final drop-off, our focus is a calm, beautiful and well-timed journey."
          />
          <Reveal delay={0.1} className="relative mt-10 hidden aspect-[3/2] overflow-hidden lg:block">
            <Photo photo={images.details.chauffeurHands} sizes="40vw" />
          </Reveal>
        </div>

        <ul className="grid gap-px self-center bg-ink/10 sm:grid-cols-2 lg:col-span-7">
          {valuePoints.map((point, i) => (
            <Reveal as="li" key={point.title} delay={i * 0.08} className="group bg-paper p-8 sm:p-10">
              <div className="flex items-start justify-between">
                <span className="flex size-14 items-center justify-center border border-ink/10 text-accent-strong transition-colors duration-500 group-hover:border-accent group-hover:bg-ink group-hover:text-accent">
                  <Icon name={point.icon} className="size-6" />
                </span>
                <span aria-hidden className="display text-3xl text-ink/15">0{i + 1}</span>
              </div>
              <h3 className="display mt-8 text-[1.75rem]">{point.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/60">{point.description}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
