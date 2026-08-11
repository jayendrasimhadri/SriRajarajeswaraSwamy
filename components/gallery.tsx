"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { galleryPhotos } from "@/data/temple";
import { format } from "@/data/translations";
import { useLanguage } from "@/lib/language-context";

import { Button } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section";

/**
 * Temple Gallery.
 *
 * Renders only slots that have a real photograph (see `galleryPhotos`), so
 * there are never empty placeholder cards. Tiles keep each photograph's own
 * proportions and flow in a balanced masonry.
 */
export function Gallery() {
  const { t, language, pick } = useLanguage();
  const isTelugu = language === "te";
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const total = galleryPhotos.length;

  const open = useCallback((index: number) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setOpenIndex(index);
  }, []);

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTriggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) => (current === null ? current : (current + delta + total) % total));
    },
    [total],
  );

  /* Keyboard: Escape closes, arrows move between images. */
  useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowRight") {
        step(1);
      } else if (event.key === "ArrowLeft") {
        step(-1);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openIndex, close, step]);

  /* Lock page scroll and move focus into the dialog while it is open. */
  useEffect(() => {
    if (openIndex === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [openIndex]);

  if (total === 0) return null;

  const active = openIndex === null ? null : galleryPhotos[openIndex];

  return (
    <Section id="gallery" tone="ivory">
      <SectionHeading
        id="gallery-heading"
        eyebrow={t.gallery.eyebrow}
        heading={t.gallery.heading}
        description={t.gallery.subheading}
      />

      {/* Masonry via CSS columns, so each photograph keeps its own shape. */}
      <ul className="mt-8 gap-3 [column-count:2] sm:mt-10 sm:gap-4 lg:[column-count:3] xl:[column-count:4]">
        {galleryPhotos.map((slot, index) => (
          <Reveal
            as="li"
            key={slot.id}
            delay={Math.min(index, 6) * 60}
            className="mb-3 break-inside-avoid sm:mb-4"
          >
            <button
              type="button"
              onClick={() => open(index)}
              aria-haspopup="dialog"
              className="card card-interactive group relative block w-full overflow-hidden text-left"
            >
              <Image
                src={slot.image.src}
                alt={pick(slot.image.alt)}
                width={slot.image.width ?? 1200}
                height={slot.image.height ?? 900}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-safe:group-hover:scale-105"
              />

              {/* Caption + expand affordance */}
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-brown/85 via-brown/35 to-transparent p-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className={`text-[0.78rem] leading-snug text-ivory ${isTelugu ? "te" : ""}`}>
                  {pick(slot.caption)}
                </span>
                <Expand className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              </span>

              <span className="sr-only">
                {t.actions.viewGallery}: {pick(slot.caption)}
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      {/* Lightbox */}
      {active && openIndex !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-brown/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.gallery.lightboxLabel}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
            className="relative flex w-full max-w-3xl flex-col gap-3 outline-none"
          >
            <div className="flex items-center justify-between gap-3">
              <p className={`text-sm text-cream/80 ${isTelugu ? "te" : ""}`} aria-live="polite">
                {format(t.gallery.imageCounter, { current: openIndex + 1, total })}
              </p>
              <Button
                variant="onDark"
                onClick={close}
                aria-label={t.actions.close}
                className="h-11 w-11 !px-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>

            <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-gold/30 bg-ivory sm:aspect-[16/10]">
              <Image
                src={active.image.src}
                alt={pick(active.image.alt)}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <Button variant="onDark" onClick={() => step(-1)} aria-label={t.actions.previous}>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span className={`hidden sm:inline ${isTelugu ? "te" : ""}`}>
                  {t.actions.previous}
                </span>
              </Button>

              <p className={`truncate text-center text-sm text-cream ${isTelugu ? "te" : ""}`}>
                {pick(active.caption)}
              </p>

              <Button variant="onDark" onClick={() => step(1)} aria-label={t.actions.next}>
                <span className={`hidden sm:inline ${isTelugu ? "te" : ""}`}>{t.actions.next}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
