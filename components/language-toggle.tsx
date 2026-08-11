"use client";

import { LANGUAGES, languageNames, languageShortNames, type Language } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";

/**
 * English / తెలుగు switch.
 *
 * Rendered as a radio group so screen readers announce it as a single
 * control with a selected option, and so arrow keys behave as expected.
 * Selection is communicated by colour *and* by `aria-checked` plus a weight
 * change, never by colour alone.
 */
export function LanguageToggle({
  className = "",
  tone = "light",
  compact = false,
}: {
  className?: string;
  tone?: "light" | "dark";
  /** Tightens horizontal padding so it fits the mobile header at 320px. */
  compact?: boolean;
}) {
  const { language, setLanguage, t } = useLanguage();

  const shell =
    tone === "dark"
      ? "border-ivory/30 bg-ivory/10 backdrop-blur-sm"
      : "border-saffron/25 bg-cream/80";

  const activeStyles =
    tone === "dark" ? "bg-ivory text-brown shadow-sm" : "bg-saffron-deep text-ivory shadow-sm";

  const idleStyles =
    tone === "dark" ? "text-ivory/80 hover:text-ivory" : "text-brown-soft hover:text-brown";

  return (
    <div
      role="radiogroup"
      aria-label={t.meta.languageLabel}
      className={`flex items-center gap-0.5 rounded-full border p-0.5 ${shell} ${className}`}
    >
      {LANGUAGES.map((code: Language) => {
        const isActive = code === language;
        return (
          <button
            key={code}
            type="button"
            role="radio"
            aria-checked={isActive}
            lang={code}
            onClick={() => setLanguage(code)}
            /* Height stays at 44px for the touch target even when compact;
               only the horizontal padding tightens. */
            className={`min-h-11 rounded-full whitespace-nowrap transition-colors duration-200 ${
              compact ? "px-2.5 text-[0.78rem] sm:px-4 sm:text-[0.82rem]" : "min-w-11 px-4 text-[0.82rem]"
            } ${isActive ? `${activeStyles} font-semibold` : `${idleStyles} font-normal`} ${
              code === "te" ? "te" : ""
            }`}
          >
            {compact ? (
              <>
                <span aria-hidden="true" className="sm:hidden">
                  {languageShortNames[code]}
                </span>
                <span aria-hidden="true" className="hidden sm:inline">
                  {languageNames[code]}
                </span>
                {/* The accessible name stays the full language name. */}
                <span className="sr-only">{languageNames[code]}</span>
              </>
            ) : (
              languageNames[code]
            )}
            {isActive && <span className="sr-only"> (selected)</span>}
          </button>
        );
      })}
    </div>
  );
}
