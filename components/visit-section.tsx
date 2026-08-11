"use client";

import { Clock, ExternalLink, MapPin } from "lucide-react";

import { getMapEmbedUrl, getMapSearchUrl, temple, timings } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";

import { DirectionsButton, LinkButton } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section";

/**
 * Plan Your Visit.
 *
 * A balanced two-column split: the address and its two actions on the left,
 * an embedded map on the right. The columns share one height on desktop and
 * stack on mobile.
 *
 * This section is the single home for the full address and for the map — the
 * footer carries only a short "Chagallu, Andhra Pradesh" reference, and there
 * is no separate map banner anywhere else on the page.
 */
export function VisitSection() {
  const { t, language, pick } = useLanguage();
  const isTelugu = language === "te";

  const labelClass = `flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-saffron-deep uppercase ${
    isTelugu ? "te text-[0.8rem] tracking-normal normal-case" : ""
  }`;

  return (
    <Section id="visit" tone="wash">
      <SectionHeading
        id="visit-heading"
        eyebrow={t.visit.eyebrow}
        heading={t.visit.heading}
        headingAlt={t.visit.headingAlt}
        description={t.visit.intro}
      />

      <div className="mt-8 grid items-stretch gap-5 lg:mt-10 lg:grid-cols-2 lg:gap-6">
        {/* Location card */}
        <Reveal className="h-full">
          <div className="card flex h-full flex-col gap-5 p-5 sm:p-6">
            <div className="flex flex-col gap-3">
              <h3 className={labelClass}>
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {t.visit.locationLabel}
              </h3>

              <address
                className={`text-pretty text-xl leading-relaxed text-brown not-italic sm:text-2xl ${
                  isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
                }`}
              >
                {temple.address}
              </address>
            </div>

            <div className="rule-gold h-px w-full" aria-hidden="true" />

            {/* Darshan timings, read from the same source as the Temple
                Timings section so the two can never fall out of step. */}
            <div className="flex flex-col gap-2">
              <h3 className={labelClass}>
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                {t.visit.timingsLabel}
              </h3>
              <dl className="flex flex-col gap-1 text-base leading-relaxed text-brown">
                {timings
                  .filter((slot) => slot.value)
                  .map((slot) => (
                    <div key={slot.id} className="flex flex-wrap items-baseline gap-x-2">
                      <dt className={`font-medium text-brown-soft ${isTelugu ? "te" : ""}`}>
                        {pick(slot.label)}:
                      </dt>
                      <dd>{pick(slot.value!)}</dd>
                    </div>
                  ))}
              </dl>
            </div>

            {/* Exactly two actions, and the only ones in this section. */}
            <div className="mt-auto flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <DirectionsButton size="lg" className="w-full sm:w-auto" />
              <LinkButton
                href={getMapSearchUrl()}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                className={`w-full sm:w-auto ${isTelugu ? "te" : ""}`}
              >
                {t.actions.viewOnMaps}
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </Reveal>

        {/* Embedded map. Keyless Google embed — see getMapEmbedUrl(). The
            explicit heights reserve space so the iframe cannot shift layout. */}
        <Reveal delay={120} className="h-full">
          <div className="card h-[300px] overflow-hidden p-0 sm:h-[340px] lg:h-full lg:min-h-[26rem]">
            <iframe
              src={getMapEmbedUrl()}
              title={t.visit.mapTitle}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
