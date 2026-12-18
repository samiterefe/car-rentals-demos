import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function Testimonials() {
  if (testimonials.length === 0) return null;
  const anyIllustrative = testimonials.some((t) => t.illustrative);
  return (
    <Section tone="dark" labelledBy="testimonials-title">
      <SectionHeading
        id="testimonials-title"
        tone="light"
        align="center"
        eyebrow="Kind Words"
        title="What a perfect arrival feels like."
      />
      {anyIllustrative && (
        <Reveal className="mt-6 flex justify-center">
          <IllustrativeTag tone="light">Sample testimonials for demonstration — not real customer reviews</IllustrativeTag>
        </Reveal>
      )}
      <ul className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={t.id} delay={i * 0.1} className="flex">
            <figure className="flex flex-1 flex-col border border-ivory/10 bg-surface p-8 sm:p-10">
              <Quote aria-hidden className="size-8 text-accent" strokeWidth={1} />
              <blockquote className="display mt-6 flex-1 text-[1.5rem] leading-snug text-ivory/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 border-t border-ivory/10 pt-6">
                <p className="font-semibold">{t.author}</p>
                <p className="mt-1 text-[0.8125rem] text-ivory/50">{t.context}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
