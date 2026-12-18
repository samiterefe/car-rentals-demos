import { story } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="overflow-hidden bg-ivory py-24 sm:py-28 lg:py-36">
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] w-[85%] overflow-hidden sm:w-[78%]">
            <Photo photo={story.image} sizes="(min-width: 1024px) 40vw, 85vw" />
          </div>
          <div className="absolute -bottom-10 right-0 aspect-[4/5] w-[46%] overflow-hidden border-[10px] border-ivory sm:w-[42%]">
            <Photo photo={story.secondaryImage} sizes="(min-width: 1024px) 22vw, 45vw" />
          </div>
        </Reveal>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-3 text-accent-strong">
              <span aria-hidden className="h-px w-8 bg-current" />
              {story.eyebrow}
            </p>
            <h2 id="story-title" className="display text-[2.5rem] sm:text-5xl lg:text-[3.5rem]">
              {story.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-ink/70">
            {story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <TextLink href="/about">Our approach</TextLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
