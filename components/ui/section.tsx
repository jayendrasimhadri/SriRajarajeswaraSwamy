"use client";

import type { ReactNode } from "react";

import { useLanguage } from "@/lib/language-context";

import { OmDivider } from "./ornament";
import { Reveal } from "./reveal";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  /** `wash` adds the warm cream gradient used to separate adjacent sections. */
  tone?: "ivory" | "wash" | "cream";
  labelledBy?: string;
};

const TONES = {
  ivory: "bg-ivory",
  wash: "bg-temple-wash",
  cream: "bg-cream",
} as const;

export function Section({ id, children, className = "", tone = "ivory", labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy ?? `${id}-heading`}
      className={`scroll-mt-24 px-5 py-12 sm:px-8 sm:py-14 lg:py-16 ${TONES[tone]} ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  heading: string;
  /** The same heading in the other script, shown as a quiet second line. */
  headingAlt?: string;
  description?: string;
  align?: "center" | "left";
  divider?: boolean;
};

export function SectionHeading({
  id,
  eyebrow,
  heading,
  headingAlt,
  description,
  align = "center",
  divider = true,
}: SectionHeadingProps) {
  const { language } = useLanguage();
  const isTelugu = language === "te";
  const centered = align === "center";

  return (
    <Reveal className={centered ? "flex flex-col items-center text-center" : "text-left"}>
      {eyebrow && (
        <p
          /* Telugu gets no letter-spacing: it separates the glyph clusters. */
          className={`mb-2 text-xs font-medium tracking-[0.22em] text-saffron-deep uppercase ${
            isTelugu ? "te text-[0.8rem] tracking-normal normal-case" : ""
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        id={id}
        className={`text-balance text-3xl leading-tight text-brown sm:text-4xl lg:text-[2.75rem] ${
          isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
        }`}
      >
        {heading}
      </h2>

      {headingAlt && (
        <p
          lang={isTelugu ? "en" : "te"}
          className={`mt-1.5 text-base text-brown-soft/85 sm:text-lg ${
            isTelugu ? "" : "te-serif"
          }`}
        >
          {headingAlt}
        </p>
      )}

      {divider && <OmDivider className={`mt-4 ${centered ? "justify-center" : "justify-start"}`} />}

      {description && (
        <p
          className={`mt-4 max-w-2xl text-pretty text-[0.98rem] leading-relaxed text-brown-soft sm:text-lg ${
            isTelugu ? "te" : ""
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
