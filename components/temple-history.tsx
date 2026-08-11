"use client";

import { Crown } from "lucide-react";

import { useLanguage } from "@/lib/language-context";

import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section";

/**
 * Temple History.
 *
 * Contains only what the temple has provided: the temple's place in the
 * spiritual heritage of Chagallu, and its traditional association with Raja
 * Rajaraja Narendra. No construction year, dynasty, reign period,
 * claim or historical event is stated, because none was supplied.
 */
export function TempleHistory() {
  const { t, language } = useLanguage();
  const isTelugu = language === "te";

  return (
    <Section id="history" tone="ivory">
      <SectionHeading
        id="history-heading"
        eyebrow={t.history.eyebrow}
        heading={t.history.heading}
        headingAlt={t.history.headingAlt}
      />

      <div className="mx-auto mt-6 max-w-3xl sm:mt-8">
        <Reveal delay={80}>
          <p
            className={`text-pretty text-center text-[1.02rem] leading-[1.85] text-brown sm:text-lg ${
              isTelugu ? "te" : ""
            }`}
          >
            {t.history.body}
          </p>
        </Reveal>

        {/* The founder, given the emphasis the temple gives it. */}
        <Reveal delay={160} className="mt-6 flex justify-center">
          <div className="card-muted flex items-center gap-4 px-5 py-4 sm:px-6">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-ivory text-saffron"
            >
              <Crown className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p
                className={`text-xs tracking-[0.18em] text-saffron-deep uppercase ${
                  isTelugu ? "te text-[0.8rem] tracking-normal normal-case" : ""
                }`}
              >
                {t.history.founderLabel}
              </p>
              <p
                className={`mt-1 text-lg text-brown sm:text-xl ${
                  isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
                }`}
              >
                {t.history.founderName}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <p
            className={`mt-6 text-center text-sm leading-relaxed text-brown-soft/85 ${
              isTelugu ? "te" : ""
            }`}
          >
            {t.history.note}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
