"use client";

import Image from "next/image";
import { ChevronDown, MapPin } from "lucide-react";

import { temple } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";

import { DirectionsButton, LinkButton } from "./ui/button";
import { Mandala } from "./ui/ornament";

/**
 * Hero.
 *
 * When `temple.heroImage` is set (drop a photograph in /public/images/hero/
 * and reference it from data/temple.ts) it becomes the background, under a
 * dark scrim that keeps the text readable. Until then the hero falls back to
 * a deep devotional gradient with mandala line work — no unrelated temple
 * photograph is presented as this temple.
 */
export function Hero() {
  const { t, language, pick } = useLanguage();
  const isTelugu = language === "te";
  const hero = temple.heroImage;

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        {hero ? (
          <>
            <Image
              src={hero.src}
              alt={pick(hero.alt)}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            {/* Scrim: dark enough for AA contrast on the headline */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-brown/75 via-brown/60 to-brown/85"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,#7a3d0d_0%,#4a2a12_45%,#2a1809_100%)]"
          />
        )}

        {/* Ornamental line work, quiet in both cases */}
        <Mandala
          className="animate-drift absolute -top-24 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 text-gold/20 sm:h-[34rem] sm:w-[34rem]"
          petals={20}
        />
        <Mandala
          className="absolute -bottom-40 -left-24 h-72 w-72 text-gold/10 sm:h-96 sm:w-96"
          petals={12}
        />
      </div>

      <div className="mx-auto flex min-h-[32rem] w-full max-w-4xl flex-col items-center justify-center px-5 py-14 text-center sm:px-8 sm:py-16 lg:min-h-[36rem]">
        {/* Devotional line */}
        <p
          lang="te"
          className="te-serif mb-4 text-base tracking-wide text-gold sm:text-lg"
        >
          {t.hero.mantra}
        </p>

        <h1
          id="hero-heading"
          className={`text-balance text-[2.25rem] leading-[1.15] text-ivory sm:text-5xl lg:text-6xl ${
            isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
          }`}
        >
          {t.hero.title}
        </h1>

        <p
          lang={isTelugu ? "en" : "te"}
          className={`mt-2 text-lg text-cream/90 sm:text-2xl ${isTelugu ? "" : "te-serif"}`}
        >
          {t.hero.titleAlt}
        </p>

        <span
          aria-hidden="true"
          className="rule-gold my-5 h-px w-40 max-w-full sm:w-56"
        />

        <p
          className={`max-w-xl text-pretty text-[0.98rem] leading-relaxed text-cream/85 sm:text-lg ${
            isTelugu ? "te" : ""
          }`}
        >
          {t.hero.tagline}
        </p>

        <p
          className={`mt-4 inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-ivory/10 px-4 py-2 text-sm text-cream backdrop-blur-sm ${
            isTelugu ? "te" : ""
          }`}
        >
          <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          {t.hero.location}
        </p>

        <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          <DirectionsButton size="lg" />
          <LinkButton
            href="#about"
            variant="onDark"
            size="lg"
            className={isTelugu ? "te" : ""}
          >
            {t.actions.exploreTemple}
          </LinkButton>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute inset-x-0 bottom-4 mx-auto hidden h-11 w-fit items-center gap-2 rounded-full px-4 text-xs tracking-[0.18em] text-cream/70 uppercase transition-colors hover:text-cream lg:inline-flex"
      >
        <span className={isTelugu ? "te tracking-normal normal-case" : ""}>{t.hero.scrollHint}</span>
        <ChevronDown className="h-4 w-4 motion-safe:animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
