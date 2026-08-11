"use client";

import Image from "next/image";

import type { OrnamentVariant, TempleImage as TempleImageData } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";

import { Ornament } from "./ornament";

type TempleImageProps = {
  /** Supply a real photograph to replace the ornamental placeholder. */
  image: TempleImageData | null;
  ornament: OrnamentVariant;
  className?: string;
  /** Responsive `sizes` hint passed through to next/image. */
  sizes?: string;
  priority?: boolean;
  /** Shown under the ornament while no photograph exists. */
  placeholderLabel?: string;
};

/**
 * One image slot in the temple site.
 *
 * With a photograph it renders an optimised, lazily-loaded next/image.
 * Without one it renders devotional line art plus a quiet "photograph to be
 * added" note, so the page never shows a broken image and never implies that
 * a stock photograph belongs to this temple.
 *
 * To publish a real photograph, drop the file under /public/images/ and set
 * the corresponding `image` field in data/temple.ts. Nothing else changes.
 */
export function TempleImage({
  image,
  ornament,
  className = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  placeholderLabel,
}: TempleImageProps) {
  const { t, pick, language } = useLanguage();

  if (image) {
    return (
      <div className={`relative overflow-hidden bg-cream ${className}`}>
        <Image
          src={image.src}
          alt={pick(image.alt)}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-safe:group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-cream to-ivory p-6 ${className}`}
    >
      {/* Faint ruled backdrop, so empty slots still feel designed */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, var(--color-brown) 0 1px, transparent 1px 12px)",
        }}
      />
      <Ornament
        variant={ornament}
        className="relative h-20 w-20 text-saffron/70 sm:h-24 sm:w-24"
      />
      <span
        className={`relative text-center text-[0.75rem] tracking-wide text-brown-soft/85 uppercase ${
          language === "te" ? "te normal-case" : ""
        }`}
      >
        {placeholderLabel ?? t.common.photoComingSoon}
      </span>
    </div>
  );
}
