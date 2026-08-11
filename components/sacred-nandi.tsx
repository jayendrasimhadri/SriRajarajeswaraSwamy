"use client";

import Image from "next/image";

import { nandi } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";

import { OmDivider, Ornament } from "./ui/ornament";
import { Reveal } from "./ui/reveal";
import { Section } from "./ui/section";

/**
 * The Sacred Nandi.
 *
 * Photograph-led when one exists: set `nandi.image` in data/temple.ts and it
 * becomes the hero of the section. Until then the section stays compact —
 * a small ornament above the text rather than a large empty image block.
 *
 * The copy deliberately says only "ancient": no age, stone type, sculptor or
 * dynasty has been provided, and none is invented.
 */
export function SacredNandi() {
  const { t, language } = useLanguage();
  const isTelugu = language === "te";
  const photo = nandi.image;

  return (
    <Section id="nandi" tone="ivory" labelledBy="nandi-heading">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <figure className="card overflow-hidden p-0">
            {photo && (
              <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
                <Image
                  src={photo.src}
                  alt={t.nandi.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
            )}

            <figcaption className="flex flex-col items-center px-6 py-8 text-center sm:px-10 sm:py-10">
              {photo ? (
                <OmDivider className="justify-center" />
              ) : (
                <Ornament variant="nandi" className="h-16 w-16 text-saffron/70 sm:h-20 sm:w-20" />
              )}

              <h2
                id="nandi-heading"
                className={`mt-4 text-3xl leading-tight text-brown sm:text-4xl ${
                  isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
                }`}
              >
                {t.nandi.heading}
              </h2>

              <p
                lang={isTelugu ? "en" : "te"}
                className={`mt-2 text-base text-brown-soft/85 sm:text-lg ${
                  isTelugu ? "" : "te-serif"
                }`}
              >
                {t.nandi.headingAlt}
              </p>

              <p
                className={`mt-4 max-w-2xl text-pretty leading-[1.85] text-brown sm:text-[1.05rem] ${
                  isTelugu ? "te" : ""
                }`}
              >
                {t.nandi.body}
              </p>

              <p
                className={`mt-5 text-sm tracking-[0.14em] text-saffron-deep uppercase ${
                  isTelugu ? "te tracking-normal normal-case" : ""
                }`}
              >
                {t.nandi.caption}
              </p>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}
