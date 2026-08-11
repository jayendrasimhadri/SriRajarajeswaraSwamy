"use client";

import { temple } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";

import { Mandala } from "./ui/ornament";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section";

export function TempleIntro() {
  const { t, language, pick } = useLanguage();
  const isTelugu = language === "te";

  return (
    <Section id="about" tone="wash" className="relative overflow-hidden">
      <Mandala
        className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 text-gold/15"
        petals={18}
      />

      <SectionHeading
        id="about-heading"
        eyebrow={t.intro.eyebrow}
        heading={t.intro.heading}
        headingAlt={t.intro.headingAlt}
      />

      <div className="relative mx-auto mt-6 max-w-3xl space-y-4 text-center sm:mt-8">
        <Reveal delay={80}>
          <p
            className={`text-pretty text-[1.02rem] leading-[1.85] text-brown sm:text-lg ${
              isTelugu ? "te" : ""
            }`}
          >
            {t.intro.body}
          </p>
        </Reveal>

        <Reveal delay={160}>
          <p className={`text-pretty leading-[1.85] text-brown-soft ${isTelugu ? "te" : ""}`}>
            {t.intro.bodySecondary}
          </p>
        </Reveal>

        <Reveal delay={240}>
          <p className={`pt-2 text-sm tracking-wide text-saffron-deep ${isTelugu ? "te" : ""}`}>
            {pick(temple.category)} · {pick(temple.locality)}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
