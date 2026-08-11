"use client";

import { useLanguage } from "@/lib/language-context";

/** Keyboard users land here first and can jump past the header. */
export function SkipLink() {
  const { t, language } = useLanguage();

  return (
    <a href="#main" className={`skip-link ${language === "te" ? "te" : ""}`}>
      {t.meta.skipToContent}
    </a>
  );
}
