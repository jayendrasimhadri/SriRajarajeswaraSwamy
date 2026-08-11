/**
 * Canonical site origin.
 *
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment to the temple's real
 * domain; the placeholder below only affects local development and is used
 * for canonical URLs, Open Graph tags, robots.txt and the sitemap.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://srirajarajeswaraswamytemple-chagallu.example"
).replace(/\/$/, "");
