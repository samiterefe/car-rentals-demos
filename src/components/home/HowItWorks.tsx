import { brand } from "@/config/brand";
import { processSteps } from "@/data/content";
import { quoteHref } from "@/data/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function HowItWorks() {
  return (
    <Section tone="paper" labelledBy="process-title">
      <SectionHeading
        id="process-title"
        align="center"
        eyebrow="How It Works"
        title="From first idea to arrival."
        description="A simple, personal process — no online checkout, no surprises."
      />
      <ol className="relative mt-16 grid gap-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
        <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-ink/10 lg:block" />
        {processSteps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.1} className="relative text-center">
            <span className="relative mx-auto flex size-16 items-center justify-center border border-ink/10 bg-paper text-accent-strong">
              <Icon name={step.icon} className="size-6" />
            </span>
            <p className="eyebrow mt-7 text-ink/40">Step 0{i + 1}</p>
            <h3 className="display mt-3 text-[1.75rem]">{step.title}</h3>
            <p className="mx-auto mt-3 max-w-[16rem] leading-relaxed text-ink/60">{step.description}</p>
          </Reveal>
        ))}
      </ol>
      <Reveal className="mt-16 flex justify-center">
        <ButtonLink href={quoteHref} variant="dark" size="lg">
          {brand.cta.primary}
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
