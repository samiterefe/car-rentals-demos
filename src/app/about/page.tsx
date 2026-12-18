import { images } from "@/config/images";
import { about } from "@/data/content";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCta } from "@/components/home/FinalCta";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Who we are and how we approach wedding transportation: presentation, punctuality and personal service for every arrival.",
  path: "/about",
  image: about.hero.image,
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        description={about.hero.description}
        image={about.hero.image}
      />

      <section aria-labelledby="intro-title" className="bg-ivory py-20 sm:py-24 lg:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
            <Photo photo={about.intro.image} sizes="(min-width: 1024px) 40vw, 100vw" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading id="intro-title" eyebrow="Our Story" title={about.intro.title} />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-ink/70">
              {about.intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </Container>
      </section>

      <Section tone="dark" labelledBy="principles-title">
        <SectionHeading
          id="principles-title"
          tone="light"
          align="center"
          eyebrow="Our Commitment"
          title="What you can expect from us."
        />
        <ul className="mt-16 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
          {about.principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="bg-ink p-8 sm:p-10">
              <Icon name={p.icon} className="size-7 text-accent" />
              <h3 className="display mt-8 text-[1.75rem]">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-ivory/60">{p.description}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <section aria-labelledby="approach-title" className="bg-paper py-20 sm:py-24 lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading id="approach-title" eyebrow="Service Approach" title={about.approach.title} />
            <ol className="mt-12 space-y-10">
              {about.approach.items.map((item, i) => (
                <Reveal as="li" key={item.title} delay={i * 0.08} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-ink/10 pt-8">
                  <span className="display text-3xl text-accent-strong">0{i + 1}</span>
                  <div>
                    <h3 className="display text-[1.75rem]">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/65">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-2 gap-4 self-center lg:col-span-5 lg:col-start-8">
            <Reveal className="relative col-span-2 aspect-[3/2] overflow-hidden">
              <Photo photo={about.approach.image} sizes="(min-width: 1024px) 40vw, 100vw" />
            </Reveal>
            <Reveal delay={0.1} className="relative aspect-square overflow-hidden">
              <Photo photo={images.details.mercedesStar} sizes="(min-width: 1024px) 20vw, 50vw" />
            </Reveal>
            <Reveal delay={0.15} className="relative aspect-square overflow-hidden">
              <Photo photo={images.wedding.floralArch} sizes="(min-width: 1024px) 20vw, 50vw" />
            </Reveal>
          </div>
        </Container>
      </section>

      <FinalCta
        title="Let's plan your arrival together."
        description="Tell us about your celebration and we will help you choose the right vehicles."
        image={images.fleet.amgGtHotel}
      />
    </>
  );
}
