import type { Translation } from "@/data/translations";

/** Section anchors, shared by the header and the footer. */
export const navLinks = [
  { id: "home", href: "#home" },
  { id: "about", href: "#about" },
  { id: "deities", href: "#deities" },
  { id: "gallery", href: "#gallery" },
  { id: "visit", href: "#visit" },
] as const satisfies readonly { id: keyof Translation["nav"]; href: string }[];

export type NavLink = (typeof navLinks)[number];
