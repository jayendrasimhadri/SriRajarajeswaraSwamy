"use client";

import { MapPin } from "lucide-react";

import { useLanguage } from "@/lib/language-context";

/**
 * Footer.
 *
 * A small closing area, not a content section: temple name in both scripts,
 * the locality, the mantra and the copyright. No navigation, no language
 * switch and no call to action — those live in the header and the page.
 */
export function Footer() {
  const { t, language } = useLanguage();
  const isTelugu = language === "te";

  return (
    <footer className="bg-brown text-cream/85">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-5 py-8 text-center sm:px-8 sm:py-9">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="devanagari flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 text-lg leading-none text-gold"
          >
            ॐ
          </span>
          <p
            className={`text-base leading-snug text-ivory sm:text-lg ${
              isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
            }`}
          >
            {t.footer.templeName}
          </p>
        </div>

        <p
          lang={isTelugu ? "en" : "te"}
          className={`text-sm text-cream/70 ${isTelugu ? "" : "te-serif"}`}
        >
          {t.footer.templeNameAlt}
        </p>

        <p
          className={`flex items-center gap-1.5 text-sm text-cream/75 ${isTelugu ? "te" : ""}`}
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          {t.footer.location}
        </p>

        <p lang="sa" className="devanagari text-[0.95rem] text-gold">
          {t.footer.mantra}
        </p>

        <p
          className={`mt-2 w-full border-t border-cream/15 pt-4 text-[0.78rem] leading-relaxed text-cream/65 ${
            isTelugu ? "te" : ""
          }`}
        >
          {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
