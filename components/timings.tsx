"use client";

import { Clock, Sunrise, Sunset } from "lucide-react";

import { timings } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";

import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section";

const ICONS = {
  morning: Sunrise,
  evening: Sunset,
} as const;

/**
 * Temple timings.
 *
 * Reads the confirmed darshan hours from `data/temple.ts` — the same source
 * the Plan Your Visit summary uses, so the two can never disagree.
 */
export function Timings() {
  const { t, language, pick } = useLanguage();
  const isTelugu = language === "te";

  return (
    <Section id="timings" tone="ivory">
      <SectionHeading
        id="timings-heading"
        eyebrow={t.timings.eyebrow}
        heading={t.timings.heading}
        headingAlt={t.timings.headingAlt}
      />

      <Reveal delay={80} className="mx-auto mt-6 max-w-3xl">
        <div className="card-muted overflow-hidden">
          <ul className="divide-y divide-gold/20 sm:grid sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {timings.map((slot) => {
              const Icon = ICONS[slot.id as keyof typeof ICONS] ?? Clock;
              return (
                <li key={slot.id} className="flex items-center gap-4 px-6 py-5 sm:px-8">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-ivory text-saffron"
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <div className="min-w-0">
                    <p
                      className={`text-xs tracking-[0.18em] text-saffron-deep uppercase ${
                        isTelugu ? "te tracking-normal normal-case" : ""
                      }`}
                    >
                      {pick(slot.label)}
                    </p>
                    <p
                      className={`mt-1 text-lg text-brown ${
                        isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
                      }`}
                    >
                      {slot.value ? pick(slot.value) : "—"}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
