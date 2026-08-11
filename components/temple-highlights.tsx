"use client";

import type { OrnamentVariant } from "@/data/temple";
import type { Translation } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";

import { Ornament } from "./ui/ornament";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section";

/** Icon-and-text blocks rather than heavy cards, to keep the page calm. */
const HIGHLIGHTS: { id: keyof Translation["highlights"]["items"]; ornament: OrnamentVariant }[] = [
  { id: "peetham", ornament: "trishul" },
  { id: "deity", ornament: "lingam" },
  { id: "nandi", ornament: "nandi" },
  { id: "heritage", ornament: "gopuram" },
  { id: "shrines", ornament: "gada" },
];

export function TempleHighlights() {
  const { t, language } = useLanguage();
  const isTelugu = language === "te";

  return (
    <Section id="highlights" tone="ivory">
      <SectionHeading
        id="highlights-heading"
        eyebrow={t.highlights.eyebrow}
        heading={t.highlights.heading}
      />

      {/* Five items: two rows on tablet, a single row of five on desktop. */}
      <ul className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5 lg:gap-x-4">
        {HIGHLIGHTS.map((highlight, index) => {
          const copy = t.highlights.items[highlight.id];
          return (
            <Reveal as="li" key={highlight.id} delay={index * 90} className="group text-center">
              <span
                aria-hidden="true"
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-cream text-saffron shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors duration-500 group-hover:border-gold/60"
              >
                <Ornament variant={highlight.ornament} className="h-9 w-9" />
              </span>

              <h3
                className={`mt-4 text-lg text-brown sm:text-xl ${
                  isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
                }`}
              >
                {copy.title}
              </h3>

              <p
                className={`mx-auto mt-2 max-w-xs text-pretty text-[0.92rem] leading-relaxed text-brown-soft/90 ${
                  isTelugu ? "te" : ""
                }`}
              >
                {copy.body}
              </p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
