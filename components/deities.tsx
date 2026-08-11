"use client";

import type { Shrine } from "@/data/temple";
import { shrines } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";

import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section";
import { TempleImage } from "./ui/temple-image";

function DeityCard({ shrine, wide = false }: { shrine: Shrine; wide?: boolean }) {
  const { t, language, pick } = useLanguage();
  const isTelugu = language === "te";

  const groupLabel: Record<Shrine["group"], string> = {
    principal: t.deities.principalLabel,
    trishakti: t.deities.trishaktiLabel,
    shrine: t.deities.shrineLabel,
  };

  return (
    <article
      className={`card card-interactive flex h-full flex-col overflow-hidden ${
        shrine.group === "principal" ? "border-gold/60" : ""
      }`}
    >
      <TempleImage
        image={shrine.image}
        ornament={shrine.ornament}
        className={wide ? "aspect-[16/9] w-full" : "aspect-[4/3] w-full"}
        sizes={
          wide
            ? "(max-width: 1024px) 100vw, 768px"
            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        }
        placeholderLabel={pick(shrine.name)}
      />

      <div className="flex flex-1 flex-col gap-1.5 border-t border-gold/20 px-5 py-4">
        <h3
          className={`text-pretty leading-snug text-brown ${
            wide ? "text-xl sm:text-2xl" : "text-lg"
          } ${isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"}`}
        >
          {pick(shrine.name)}
        </h3>
        <p
          className={`mt-auto text-[0.78rem] leading-relaxed ${
            shrine.group === "principal" ? "text-saffron-deep" : "text-brown-soft/85"
          } ${isTelugu ? "te" : ""}`}
        >
          {groupLabel[shrine.group]}
        </p>
      </div>
    </article>
  );
}

function GroupHeading({ children }: { children: string }) {
  const { language } = useLanguage();

  return (
    <Reveal delay={80}>
      <h3
        className={`mt-10 mb-4 text-center text-xs tracking-[0.2em] text-saffron-deep uppercase ${
          language === "te" ? "te text-[0.8rem] tracking-normal normal-case" : ""
        }`}
      >
        {children}
      </h3>
    </Reveal>
  );
}

/**
 * Sacred Deities.
 *
 * Ordered by the temple's own hierarchy — the principal deity first and given
 * a wider card, then Trishakti, then the other shrines. Each deity is
 * presented as part of the temple's identity; nothing here is attributed to
 * visitor reviews.
 */
export function Deities() {
  const { t } = useLanguage();

  const principal = shrines.find((shrine) => shrine.group === "principal");
  const trishaktiForms = shrines.filter((shrine) => shrine.group === "trishakti");
  const otherShrines = shrines.filter((shrine) => shrine.group === "shrine");

  return (
    <Section id="deities" tone="wash">
      <SectionHeading
        id="deities-heading"
        eyebrow={t.deities.eyebrow}
        heading={t.deities.heading}
        headingAlt={t.deities.headingAlt}
        description={t.deities.intro}
      />

      {/* Principal deity, given the widest treatment. */}
      {principal && (
        <Reveal className="mx-auto mt-8 max-w-3xl">
          <DeityCard shrine={principal} wide />
        </Reveal>
      )}

      <GroupHeading>{t.deities.trishaktiGroupHeading}</GroupHeading>
      <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3 sm:gap-5">
        {trishaktiForms.map((shrine, index) => (
          <Reveal as="li" key={shrine.id} delay={index * 90} className="h-full">
            <DeityCard shrine={shrine} />
          </Reveal>
        ))}
      </ul>

      <GroupHeading>{t.deities.shrineGroupHeading}</GroupHeading>
      <ul className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2 sm:gap-5">
        {otherShrines.map((shrine, index) => (
          <Reveal as="li" key={shrine.id} delay={index * 90} className="h-full">
            <DeityCard shrine={shrine} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
