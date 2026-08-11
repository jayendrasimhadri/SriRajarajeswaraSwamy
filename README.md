# Sri Rajarajeswara Swamy Temple, Chagallu

శ్రీ రాజరాజేశ్వర స్వామి ఆలయం — the temple's website.

A bilingual (English / తెలుగు), mobile-first single-page site built with
Next.js, TypeScript and Tailwind CSS.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

Set the real domain before deploying, so canonical URLs, the sitemap and
social previews point at the right place:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

The embedded map in Plan Your Visit needs no configuration and no API key —
it uses Google's keyless embed built from the temple address. If you later
want the official Maps Embed API (custom zoom, a pinned place ID), set:

```bash
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL=https://www.google.com/maps/embed/v1/place?key=...&q=...
```

Anything in a `NEXT_PUBLIC_` variable is visible to visitors, so restrict
that key to the temple's domain in the Google Cloud console.

## Updating the site's content

**All temple information lives in one file: [`data/temple.ts`](data/temple.ts).**
Nothing is hard-coded into the page components, so this is the only file to
edit for content changes.

| To change…                    | Edit                                                |
| ----------------------------- | --------------------------------------------------- |
| Name, address, locality       | the `temple` object                                 |
| Phone, email, website         | `phone`, `email`, `website` (currently `null`)      |
| Temple timings                | the `timings` array                                 |
| Festivals and events          | the `festivals` array (currently empty)             |
| Shrines                       | the `shrines` array                                 |
| Gallery tiles                 | the `gallerySlots` array (see note below)           |
| Photographs                   | see [`public/images/README.md`](public/images/README.md) |
| Wording, labels, translations | [`data/translations.ts`](data/translations.ts)      |

### Changing temple timings

Darshan timings live in the `timings` array and are currently:

| | |
| ------- | ------------------ |
| Morning | 5:00 AM – 10:00 AM |
| Evening | 4:00 PM – 7:00 PM  |

Both the Temple Timings section and the Plan Your Visit summary read from that
one array, so editing it updates both — there is no second copy anywhere.

### The gallery only shows real photographs

`gallerySlots` lists every tile the temple may eventually want, but the gallery
renders only the ones that actually have an `image` — a slot still awaiting a
photograph simply doesn't appear, rather than showing an empty placeholder
card. Add the photograph and its tile shows up on its own.

### Adding a festival

`festivals` is empty, so that section currently shows a placeholder. Adding an
entry replaces it with proper event cards:

```ts
export const festivals: Festival[] = [
  {
    id: "maha-shivaratri",
    name: { en: "Maha Shivaratri", te: "మహా శివరాత్రి" },
    date: "2027-03-07",                     // or null if not announced
    time: { en: "All night", te: "రాత్రి అంతా" },
    description: { en: "…", te: "…" },
    image: null,                            // or a photograph
    specialPooja: { en: "…", te: "…" },
  },
];
```

## Content accuracy

This is the site's most important rule, and the code is built around it.

**Nothing on this site is invented.** The site tells the temple's own story,
supplied by the temple: the principal deity Sri Rajarajeswara Swamy, the
Trishakti Peetham identity (Saraswati Devi, Parvati Devi, Lakshmi Devi), the
shrines of Lord Hanuman and the Navagrahas, the ancient stone Nandi, and the
temple's traditional association with Rajaraja Narendra.

Everything **not** supplied is `null` or empty in the data file, and the page
shows "Information will be updated soon." in its place: construction year,
dynasty, reign period, priests, festival dates, phone, email, website, social
media and coordinates. Darshan timings have since been confirmed and are
published.

Two boundaries the code deliberately holds:

- **The Nandi is described only as "ancient."** No age, stone type, sculptor,
  dynasty or archaeological classification has been provided, so none appears
  anywhere in the copy. Resist adding one later without a source.
- **The images in `public/images/` are AI-generated, not photographs of this
  temple.** They were supplied and approved for use by the site owner, and the
  site presents them as the temple. They should be replaced with genuine
  photographs as soon as any are available — see
  [`public/images/README.md`](public/images/README.md); each swap is one `src`
  and one `alt` in `data/temple.ts`. The **Nandi** is the only subject with no
  image at all — its section renders compact line art instead, and its gallery
  slot stays hidden, because the gallery shows real photographs or nothing.

The structured data (`components/structured-data.tsx`) follows the same rule:
it deliberately omits phone, opening hours and coordinates rather than putting
guesses into search results.

## Project layout

```
app/
  layout.tsx          metadata, fonts, SEO
  page.tsx            section order
  globals.css         palette, typography, motion
  sitemap.ts robots.ts
components/           one file per section, plus ui/ primitives
data/
  temple.ts           all temple information
  translations.ts     all English and Telugu copy
lib/
  language-context.tsx  language provider
  language-store.ts     stores the preference
public/images/        photographs
```

## Notes on how it is built

- **Bilingual** — `data/translations.ts` holds both languages, keyed `en` and
  `te`. TypeScript fails the build if an English key has no Telugu
  counterpart. The chosen language persists across visits and syncs across
  tabs, and `<html lang>` updates with it.
- **Accessibility** — semantic landmarks, one `h1` with a correct heading
  order, keyboard-operable menu and lightbox (Escape and arrow keys), visible
  focus rings, 44px minimum touch targets, and meaning never carried by colour
  alone. Pinch-zoom is not blocked.
- **Motion** — a gentle fade as sections scroll in, fully disabled under
  `prefers-reduced-motion`. Sections stay visible with JavaScript disabled.
- **Performance** — statically prerendered, no image requests at all while
  placeholders are in use, and photographs go through Next.js image
  optimisation with lazy loading once added.
- **Directions** — the "Get Directions" button uses the keyless Google Maps URL
  API with the temple address, so no API key is required. If exact coordinates
  are confirmed later, set `temple.coordinates` and they are used instead —
  the directions link, the "View on Google Maps" link and the embedded map all
  pick them up.
- **No duplicated controls** — the language switch appears only in the header,
  the full street address only in Plan Your Visit (the footer carries the short
  locality), and the map only in Plan Your Visit. Cards across every section
  share one radius, border and shadow, defined as `.card` in `globals.css`.

## Future CMS integration

`data/temple.ts` is the single seam. Swapping the exported constants for data
fetched from a CMS or database requires no changes to the components, as long
as the exported shapes stay the same.
