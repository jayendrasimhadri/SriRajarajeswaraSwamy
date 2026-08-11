"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger, in milliseconds, applied when the element enters the viewport. */
  delay?: number;
  as?: ElementType;
};

/**
 * Gentle fade-and-rise as a section scrolls into view.
 *
 * The visible state lives on the DOM node (`data-visible`) rather than in
 * React state: the observer's only job is to flip an attribute, so there is
 * no re-render per section as the user scrolls.
 *
 * Degradation is deliberate on both axes. The hiding rule in globals.css is
 * scoped to `[data-js="true"]`, which only the inline bootstrap script in the
 * layout sets — so with JavaScript disabled every section renders visible.
 * `prefers-reduced-motion` disables the movement entirely.
 */
export function Reveal({ children, className = "", delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Very old browsers without IntersectionObserver: show immediately.
    if (typeof IntersectionObserver === "undefined") {
      node.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "true";
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      data-visible="false"
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
