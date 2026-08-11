"use client";

import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { temple } from "@/data/temple";
import { useLanguage } from "@/lib/language-context";
import { navLinks } from "@/lib/nav";

import { LanguageToggle } from "./language-toggle";

export function Navbar() {
  const { t, language, pick } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isTelugu = language === "te";

  /* Solidify the header once the hero starts scrolling away. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  /* Escape closes the menu and returns focus to the trigger. */
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  /* Lock background scrolling while the mobile menu covers the page. */
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  /* Keep Tab inside the open panel. */
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-500 ${
        scrolled || open
          ? "border-b border-saffron/15 bg-ivory/95 shadow-[0_2px_20px_-12px_rgba(58,36,21,0.5)] backdrop-blur-md"
          : "border-b border-transparent bg-ivory/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          onClick={close}
          className="flex min-h-11 shrink items-center gap-2.5 rounded-lg py-1 pr-2"
        >
          <span
            aria-hidden="true"
            className="devanagari flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-cream text-xl leading-none text-saffron shadow-inner sm:h-11 sm:w-11"
          >
            ॐ
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span
              className={`truncate text-[0.95rem] text-brown sm:text-base lg:text-lg ${
                isTelugu ? "te-serif" : "font-[family-name:var(--font-display)]"
              }`}
            >
              {/* The full name only fits alongside the nav on wide screens. */}
              <span className="2xl:hidden">
                {isTelugu ? temple.shortName.te : temple.shortName.en}
              </span>
              <span className="hidden 2xl:inline">
                {isTelugu ? temple.teluguName : temple.name}
              </span>
            </span>
            {/* Hidden on the narrowest screens, where the mobile header is
                just logo + name + language + menu. The locality is still in
                the hero and the footer. */}
            <span
              className={`hidden truncate whitespace-nowrap sm:block ${
                isTelugu
                  ? "te text-[0.75rem]"
                  : "text-[0.75rem] tracking-[0.14em] uppercase"
              } text-saffron-deep`}
            >
              {pick(temple.locality)}
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label={t.nav.menuTitle} className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`inline-flex min-h-11 items-center rounded-full px-3 text-[0.9rem] whitespace-nowrap text-brown-soft transition-colors duration-200 hover:bg-cream hover:text-saffron-deep ${
                    isTelugu ? "te" : ""
                  }`}
                >
                  {t.nav[link.id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* The language switch lives here and nowhere else on the page, at
            every breakpoint. There is deliberately no Get Directions button
            in the header: the hero and Plan Your Visit both carry that CTA. */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageToggle compact />

          {/* Mobile menu trigger */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-saffron/25 bg-cream/70 text-brown transition-colors hover:bg-cream lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={panelRef}
        inert={!open}
        aria-hidden={!open}
        className={`grid overflow-hidden border-t bg-ivory transition-all duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)] lg:hidden ${
          open
            ? "grid-rows-[1fr] border-saffron/15 opacity-100"
            : "grid-rows-[0fr] border-transparent opacity-0"
        }`}
      >
        <nav aria-label={t.nav.menuTitle} className="min-h-0 overflow-hidden px-4 pt-2 pb-5 sm:px-6">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.id} className="border-b border-saffron/10 last:border-0">
                <a
                  href={link.href}
                  onClick={close}
                  className={`flex min-h-14 items-center text-[1.02rem] text-brown transition-colors hover:text-saffron-deep ${
                    isTelugu ? "te" : ""
                  }`}
                >
                  {t.nav[link.id]}
                </a>
              </li>
            ))}
          </ul>

        </nav>
      </div>
    </header>
  );
}
