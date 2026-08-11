"use client";

import { CalendarDays, Clock, Sparkles } from "lucide-react";

import { festivals } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";
import type { Language } from "@/data/translations";

import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section";
import { TempleImage } from "./ui/temple-image";

function formatDate(iso: string, language: Language): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(language === "te" ? "te-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/**
 * Festivals and events.
 *
 * `data/temple.ts` exports an empty `festivals` array because no official
 * dates have been provided — inventing them would be worse than an empty
 * section. The card layout below is complete and renders as soon as entries
 * are added (name, date, time, description, image, special pooja).
 */
export function Festivals() {
  const { t, language, pick } = useLanguage();
  const isTelugu = language === "te";

  return (
    <Section id="festivals" tone="wash">
      <SectionHeading
        id="festivals-heading"
        eyebrow={t.festivals.eyebrow}
        heading={t.festivals.heading}
        headingAlt={t.festivals.headingAlt}
      />

      {festivals.length === 0 ? (
        <Reveal delay={80} className="mx-auto mt-6 max-w-2xl">
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-gold/45 bg-ivory/70 px-6 py-9 text-center sm:px-10">
            <span
              aria-hidden="true"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-cream text-saffron"
            >
              <CalendarDays className="h-6 w-6" />
            </span>
            <p
              className={`text-pretty text-[1.02rem] leading-relaxed text-brown ${
                isTelugu ? "te" : ""
              }`}
            >
              {t.festivals.pending}
            </p>
          </div>
        </Reveal>
      ) : (
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {festivals.map((festival, index) => (
            <Reveal as="li" key={festival.id} delay={index * 90} className="group h-full">
              <article className="card card-interactive flex h-full flex-col overflow-hidden">
                <TempleImage
                  image={festival.image}
                  ornament="kalasam"
                  className="aspect-[16/10] w-full"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                <div className="flex flex-1 flex-col gap-3 px-5 py-5">
                  <h3
                    className={`text-xl text-brown ${
                      isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
                    }`}
                  >
                    {pick(festival.name)}
                  </h3>

                  <dl className="flex flex-wrap gap-x-4 gap-y-1 text-[0.82rem] text-brown-soft">
                    {festival.date && (
                      <div className="flex items-center gap-1.5">
                        <dt className="sr-only">{t.festivals.eyebrow}</dt>
                        <CalendarDays className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                        <dd>
                          <time dateTime={festival.date}>{formatDate(festival.date, language)}</time>
                        </dd>
                      </div>
                    )}
                    {festival.time && (
                      <div className="flex items-center gap-1.5">
                        <dt className="sr-only">{t.timings.eyebrow}</dt>
                        <Clock className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                        <dd className={isTelugu ? "te" : ""}>{pick(festival.time)}</dd>
                      </div>
                    )}
                  </dl>

                  {festival.description && (
                    <p
                      className={`text-pretty text-[0.92rem] leading-relaxed text-brown-soft ${
                        isTelugu ? "te" : ""
                      }`}
                    >
                      {pick(festival.description)}
                    </p>
                  )}

                  {festival.specialPooja && (
                    <p
                      className={`mt-auto flex items-start gap-2 rounded-xl bg-cream/80 px-3 py-2 text-[0.84rem] text-saffron-deep ${
                        isTelugu ? "te" : ""
                      }`}
                    >
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{pick(festival.specialPooja)}</span>
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      )}
    </Section>
  );
}
