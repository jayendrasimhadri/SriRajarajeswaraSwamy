"use client";

import { MapPin } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { getDirectionsUrl } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";

type Variant = "primary" | "outline" | "ghost" | "onDark";
type Size = "md" | "lg";

/* Every variant clears the 44px minimum touch target. */
const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full text-center font-medium tracking-wide " +
  "transition-all duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] disabled:opacity-60";

const VARIANTS: Record<Variant, string> = {
  /* Deep saffron rather than the lighter primary saffron: ivory text on
     #c96a18 is only 3.7:1, which fails AA for button labels. */
  primary:
    "bg-saffron-deep text-ivory shadow-[0_6px_20px_-8px_rgba(169,79,11,0.7)] hover:bg-saffron-dark hover:shadow-[0_10px_28px_-10px_rgba(169,79,11,0.8)] motion-safe:hover:-translate-y-0.5",
  outline:
    "border border-saffron/40 bg-ivory/70 text-brown hover:border-saffron hover:bg-cream motion-safe:hover:-translate-y-0.5",
  ghost: "text-brown hover:bg-cream",
  onDark:
    "border border-ivory/50 bg-ivory/10 text-ivory backdrop-blur-sm hover:border-ivory hover:bg-ivory/20 motion-safe:hover:-translate-y-0.5",
};

const SIZES: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm sm:text-[0.95rem]",
  lg: "px-6 py-3 text-[0.95rem] sm:px-8 sm:text-base",
};

function classes(variant: Variant, size: Size, extra = "") {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${extra}`.trim();
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={classes(variant, size, className)} {...props}>
      {children}
    </button>
  );
}

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function LinkButton({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a className={classes(variant, size, className)} {...props}>
      {children}
    </a>
  );
}

/**
 * The site's primary call to action.
 *
 * Opens Google Maps directions to the temple. The URL is built in
 * data/temple.ts from the temple address using the keyless Maps URL API —
 * no API key is needed, and no coordinates are invented.
 */
export function DirectionsButton({
  variant = "primary",
  size = "lg",
  className = "",
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  const { t, language } = useLanguage();

  return (
    <LinkButton
      href={getDirectionsUrl()}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      size={size}
      className={`${className} ${language === "te" ? "te" : ""}`}
    >
      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">{t.actions.getDirections}</span>
      <span className="sr-only"> ({t.visit.mapNote})</span>
    </LinkButton>
  );
}
