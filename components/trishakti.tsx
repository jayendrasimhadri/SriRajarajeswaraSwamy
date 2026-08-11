"use client";

import { trishakti } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";

import { Mandala, Ornament } from "./ui/ornament";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section";

/**
 * Trishakti Peetham.
 *
 * The temple's Shakti Peetham identity, given prominence: the three forms of
 * Divine Shakti are shown together as one group rather than as three
 * unrelated cards.
 */
export function Trishakti() {
  const { t, language, pick } = useLanguage();
  const isTelugu = language === "te";

  return (
    <Section id="trishakti" tone="cream" className="relative overflow-hidden">
      <Mandala
        className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 text-gold/12"
        petals={24}
      />

      <div className="relative">
        <SectionHeading
          id="trishakti-heading"
          eyebrow={t.trishakti.eyebrow}
          heading={t.trishakti.heading}
          headingAlt={t.trishakti.headingAlt}
        />

        <Reveal delay={80} className="mx-auto mt-6 max-w-3xl">
          <p
            className={`text-pretty text-center text-[1.02rem] leading-[1.85] text-brown sm:text-lg ${
              isTelugu ? "te" : ""
            }`}
          >
            {t.trishakti.body}
          </p>
        </Reveal>

        <Reveal delay={160}>
          <p
            className={`mt-8 text-center text-xs tracking-[0.2em] text-saffron-deep uppercase ${
              isTelugu ? "te text-[0.8rem] tracking-normal normal-case" : ""
            }`}
          >
            {t.trishakti.formsLabel}
          </p>
        </Reveal>

        <ul className="mx-auto mt-5 grid max-w-4xl gap-4 sm:grid-cols-3 sm:gap-5">
          {trishakti.map((devi, index) => (
            <Reveal as="li" key={devi.id} delay={220 + index * 90}>
              <div className="card card-interactive flex flex-col items-center gap-3 px-5 py-6 text-center">
                <span
                  aria-hidden="true"
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/35 bg-cream text-saffron"
                >
                  <Ornament variant={devi.ornament} className="h-11 w-11" />
                </span>
                <h3
                  className={`text-lg text-brown sm:text-xl ${
                    isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
                  }`}
                >
                  {pick(devi.name)}
                </h3>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
