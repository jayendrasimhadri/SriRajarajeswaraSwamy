/**
 * Centralised temple data.
 *
 * This is the ONLY place temple facts live. Components read from here; they
 * never hard-code temple information. When a CMS or database is introduced
 * later, this module is the single seam to replace — keep the shapes below
 * and everything downstream continues to work.
 *
 * CONTENT ACCURACY RULE
 * ---------------------
 * Every field must come from the temple administration or a verified source.
 * Anything unknown stays `null` / `[]`, and the UI renders a graceful
 * "Information will be updated soon." placeholder. Never fill these with
 * invented history, timings, phone numbers, festivals or statistics.
 */

export type LocalizedText = {
  en: string;
  te: string;
};

export type TempleImage = {
  /** Path under /public, e.g. "/images/gallery/temple-exterior.jpg". */
  src: string;
  /** Descriptive alt text for screen readers. Required for real photographs. */
  alt: LocalizedText;
  width?: number;
  height?: number;
};

export type Shrine = {
  id: string;
  name: LocalizedText;
  /**
   * Where the deity sits in the temple's own hierarchy: the principal deity,
   * one of the three forms of Trishakti, or another shrine within the temple.
   */
  group: "principal" | "trishakti" | "shrine";
  image: TempleImage | null;
  /** Ornament variant used when no photograph exists yet. */
  ornament: OrnamentVariant;
};

export type OrnamentVariant =
  | "lingam"
  | "lotus"
  | "veena"
  | "navagraha"
  | "gopuram"
  | "kalasam"
  | "nandi"
  | "trishul"
  | "gada";

export type Timing = {
  id: string;
  label: LocalizedText;
  /** null until official timings are supplied by the temple administration. */
  value: LocalizedText | null;
};

export type Festival = {
  id: string;
  name: LocalizedText;
  /** ISO date string, or null when not yet announced. */
  date: string | null;
  time: LocalizedText | null;
  description: LocalizedText | null;
  image: TempleImage | null;
  specialPooja: LocalizedText | null;
};

export type SocialLink = {
  id: string;
  label: string;
  href: string;
};

export const temple = {
  name: "Sri Rajarajeswara Swamy Temple",
  teluguName: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయం",
  shortName: {
    en: "Sri Rajarajeswara Swamy",
    te: "శ్రీ రాజరాజేశ్వర స్వామి",
  } satisfies LocalizedText,
  category: {
    en: "Hindu Temple",
    te: "హిందూ దేవాలయం",
  } satisfies LocalizedText,

  address: "XMQ8+MC8, Chagallu, Andhra Pradesh 534342",
  locality: {
    en: "Chagallu, Andhra Pradesh",
    te: "చాగల్లు, ఆంధ్రప్రదేశ్",
  } satisfies LocalizedText,
  /** Google Plus Code for the temple. Used to build the directions link. */
  plusCode: "XMQ8+MC8 Chagallu, Andhra Pradesh",
  /** Unverified — do not invent. Set once surveyed/confirmed coordinates exist. */
  coordinates: null as { lat: number; lng: number } | null,

  /* ---- Not yet provided by the temple administration ---- */
  phone: null as string | null,
  email: null as string | null,
  website: null as string | null,
  socialLinks: [] as SocialLink[],
  establishedYear: null as number | null,
  history: null as LocalizedText | null,

  /**
   * Hero background image.
   * Replace with a genuine photograph of the temple entrance when one is
   * available — only `src` and `alt` need to change.
   */
  heroImage: {
    src: "/images/hero/temple-entrance.jpg",
    alt: {
      en: "The entrance gateway of Sri Rajarajeswara Swamy Temple at sunset, with sculpted deities and Nandi above the gate",
      te: "సూర్యాస్తమయ వేళ శ్రీ రాజరాజేశ్వర స్వామి ఆలయ ప్రవేశ ద్వారం, ద్వారంపై దేవతా విగ్రహాలు మరియు నంది",
    },
    width: 1536,
    height: 1024,
  } as TempleImage | null,

  /**
   * Gallery. Add real photographs here — the grid, lazy loading and lightbox
   * pick them up automatically. Slots below describe the photographs the
   * temple administration may wish to add; each renders an ornamental
   * placeholder until `image` is supplied.
   */
  gallery: [] as TempleImage[],
} as const;

/**
 * Gallery slots.
 *
 * Only slots with a real `image` are rendered — the gallery shows genuine
 * photographs or nothing, never an empty placeholder card. Slots left with
 * `image: null` are the shots the temple may still wish to supply; adding one
 * makes its tile appear automatically.
 */
export const gallerySlots: {
  id: string;
  caption: LocalizedText;
  ornament: OrnamentVariant;
  image: TempleImage | null;
  span: "tall" | "normal";
}[] = [
  {
    id: "exterior",
    caption: { en: "Temple gopuram", te: "ఆలయ గోపురం" },
    ornament: "gopuram",
    image: {
      src: "/images/deities/shiva-parvati-gopuram.jpg",
      alt: {
        en: "The painted gopuram of Sri Rajarajeswara Swamy Temple, with Lord Shiva and Parvati Devi at its base",
        te: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయ గోపురం, దాని కింది భాగంలో శివుడు మరియు పార్వతి దేవి",
      },
      width: 1086,
      height: 1448,
    },
    span: "tall",
  },
  {
    id: "rajarajeswara",
    caption: { en: "Sri Rajarajeswara Swamy", te: "శ్రీ రాజరాజేశ్వర స్వామి" },
    ornament: "lingam",
    image: {
      src: "/images/deities/shiva-nataraja.jpg",
      alt: {
        en: "Lord Shiva as Nataraja within a golden arch of flames",
        te: "బంగారు అగ్ని ప్రభావళిలో నటరాజ రూపంలో శివుడు",
      },
      width: 1314,
      height: 1197,
    },
    span: "normal",
  },
  {
    id: "nandi",
    caption: { en: "The ancient stone Nandi", te: "ప్రాచీనమైన రాతి నంది" },
    ornament: "nandi",
    image: null,
    span: "tall",
  },
  {
    id: "trishakti",
    caption: { en: "Trishakti shrine", te: "త్రిశక్తి సన్నిధి" },
    ornament: "lotus",
    image: {
      src: "/images/deities/lakshmi-devi-shrine.jpg",
      alt: {
        en: "Shrine of Lakshmi Devi seated on a lotus within the temple grounds",
        te: "ఆలయ ప్రాంగణంలో కమలంపై ఆసీనురాలైన లక్ష్మి దేవి సన్నిధి",
      },
      width: 1448,
      height: 1086,
    },
    span: "normal",
  },
  {
    id: "saraswati",
    caption: { en: "Saraswati Devi", te: "సరస్వతి దేవి" },
    ornament: "veena",
    image: {
      src: "/images/deities/saraswati-devi.jpg",
      alt: {
        en: "Saraswati Devi with her veena and swan at Sri Rajarajeswara Swamy Temple",
        te: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయంలో వీణ మరియు హంసతో సరస్వతి దేవి",
      },
      width: 1254,
      height: 1254,
    },
    span: "tall",
  },
  {
    id: "navagrahas",
    caption: { en: "Navagraha shrine", te: "నవగ్రహ సన్నిధి" },
    ornament: "navagraha",
    image: {
      src: "/images/deities/navagrahas.jpg",
      alt: {
        en: "The Navagraha shrine with the nine planetary deities on their vahanas",
        te: "తమ వాహనాలపై నవగ్రహ దేవతలతో నవగ్రహ సన్నిధి",
      },
      width: 1448,
      height: 1086,
    },
    span: "normal",
  },
  {
    id: "hanuman",
    caption: { en: "Lord Hanuman", te: "శ్రీ హనుమంతుడు" },
    ornament: "gada",
    image: {
      src: "/images/deities/hanuman.jpg",
      alt: {
        en: "Lord Hanuman with his gada within a golden arch at the temple",
        te: "ఆలయంలో బంగారు ప్రభావళిలో గదతో శ్రీ హనుమంతుడు",
      },
      width: 1024,
      height: 1536,
    },
    span: "tall",
  },
  {
    id: "surroundings",
    caption: { en: "Temple entrance", te: "ఆలయ ప్రవేశ ద్వారం" },
    ornament: "gopuram",
    image: {
      src: "/images/hero/temple-entrance.jpg",
      alt: {
        en: "The entrance gateway of Sri Rajarajeswara Swamy Temple with seating along the compound wall",
        te: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయ ప్రవేశ ద్వారం మరియు ప్రాకార గోడ వెంబడి ఆసనాలు",
      },
      width: 1536,
      height: 1024,
    },
    span: "normal",
  },
];

/**
 * The sacred forms revered at the temple, in the temple's own hierarchy:
 * the principal deity, the three forms of Trishakti, then the other shrines.
 */
export const shrines: Shrine[] = [
  {
    id: "rajarajeswara",
    name: {
      en: "Sri Rajarajeswara Swamy",
      te: "శ్రీ రాజరాజేశ్వర స్వామి",
    },
    group: "principal",
    image: {
      src: "/images/deities/shiva-nataraja.jpg",
      alt: {
        en: "Sculpture of Lord Shiva as Nataraja within a golden arch of flames at Sri Rajarajeswara Swamy Temple",
        te: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయంలో బంగారు అగ్ని ప్రభావళిలో నటరాజ రూపంలో శివుని విగ్రహం",
      },
    },
    ornament: "lingam",
  },
  {
    id: "saraswati",
    name: {
      en: "Saraswati Devi",
      te: "సరస్వతి దేవి",
    },
    group: "trishakti",
    image: {
      src: "/images/deities/saraswati-devi.jpg",
      alt: {
        en: "Saraswati Devi seated on a lotus with her veena, her swan beside her, at Sri Rajarajeswara Swamy Temple",
        te: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయంలో వీణతో కమలంపై ఆసీనురాలైన సరస్వతి దేవి, పక్కన హంస",
      },
    },
    ornament: "veena",
  },
  {
    id: "parvati",
    name: {
      en: "Parvati Devi",
      te: "పార్వతి దేవి",
    },
    group: "trishakti",
    image: {
      src: "/images/deities/parvati-devi.jpg",
      alt: {
        en: "Parvati Devi seated beside Lord Shiva, sculpted at the temple gopuram",
        te: "ఆలయ గోపురంపై శివుని పక్కన ఆసీనురాలైన పార్వతి దేవి శిల్పం",
      },
    },
    ornament: "trishul",
  },
  {
    id: "lakshmi",
    name: {
      en: "Lakshmi Devi",
      te: "లక్ష్మి దేవి",
    },
    group: "trishakti",
    image: {
      src: "/images/deities/lakshmi-devi.jpg",
      alt: {
        en: "Lakshmi Devi seated on a lotus holding lotus flowers, in her shrine niche",
        te: "సన్నిధిలో కమలంపై ఆసీనురాలై కమల పుష్పాలను ధరించిన లక్ష్మి దేవి",
      },
    },
    ornament: "lotus",
  },
  {
    id: "hanuman",
    name: {
      en: "Lord Hanuman",
      te: "శ్రీ హనుమంతుడు",
    },
    group: "shrine",
    image: {
      src: "/images/deities/hanuman.jpg",
      alt: {
        en: "Lord Hanuman kneeling with his gada, garlanded, within a golden arch at the temple",
        te: "ఆలయంలో బంగారు ప్రభావళిలో గదతో మోకరిల్లి, పూలమాలలు ధరించిన శ్రీ హనుమంతుడు",
      },
    },
    ornament: "gada",
  },
  {
    id: "navagrahas",
    name: {
      en: "Navagrahas",
      te: "నవగ్రహాలు",
    },
    group: "shrine",
    image: {
      src: "/images/deities/navagrahas.jpg",
      alt: {
        en: "The Navagraha shrine — the nine planetary deities on their vahanas beneath a golden arch",
        te: "నవగ్రహ సన్నిధి — బంగారు ప్రభావళి కింద తమ వాహనాలపై నవగ్రహ దేవతలు",
      },
    },
    ornament: "navagraha",
  },
];

/** The three forms of Trishakti, in the order the temple presents them. */
export const trishakti = shrines.filter((shrine) => shrine.group === "trishakti");

/**
 * The temple's ancient stone Nandi.
 *
 * Deliberately described only as "ancient" — no age, stone type, sculptor,
 * dynasty or archaeological classification has been provided, and none is
 * invented here. Set `image` once a photograph of the Nandi is available.
 */
export const nandi = {
  image: null as TempleImage | null,
};

/**
 * Darshan timings, as confirmed by the temple. Both the Temple Timings
 * section and the Plan Your Visit summary read from here — there is no second
 * copy of these values anywhere in the codebase.
 */
export const timings: Timing[] = [
  {
    id: "morning",
    label: { en: "Morning", te: "ఉదయం" },
    value: { en: "5:00 AM – 10:00 AM", te: "5:00 AM – 10:00 AM" },
  },
  {
    id: "evening",
    label: { en: "Evening", te: "సాయంత్రం" },
    value: { en: "4:00 PM – 7:00 PM", te: "4:00 PM – 7:00 PM" },
  },
];

/**
 * Festivals and events. Empty until the temple administration supplies
 * official details — never populate this with guessed dates.
 */
export const festivals: Festival[] = [];

/* ------------------------------------------------------------------ */
/* Derived helpers                                                     */
/* ------------------------------------------------------------------ */

/**
 * Gallery tiles that actually have a photograph. The gallery renders these
 * and nothing else, so a slot awaiting a photo simply doesn't appear.
 */
export const galleryPhotos = gallerySlots.filter(
  (slot): slot is (typeof gallerySlots)[number] & { image: TempleImage } =>
    slot.image !== null && slot.image.src.trim() !== "",
);

export const hasFestivals = festivals.length > 0;

/**
 * Google Maps directions URL.
 *
 * Deliberately uses the keyless Maps URL API so directions work without an
 * API key and without inventing coordinates. If precise coordinates are
 * confirmed later, set `temple.coordinates` and they take precedence.
 */
export function getDirectionsUrl(): string {
  const destination = temple.coordinates
    ? `${temple.coordinates.lat},${temple.coordinates.lng}`
    : temple.address;

  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

/** Maps URL that shows the temple location rather than routing to it. */
export function getMapSearchUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(temple.address)}`;
}

/**
 * Source URL for the embedded map iframe in Plan Your Visit.
 *
 * Defaults to Google's keyless embed form, so no API key is shipped to the
 * browser and nothing has to be configured for the map to work.
 *
 * If the temple later wants the official Maps Embed API (custom zoom, a
 * pinned place ID), set NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL to that URL in the
 * deployment environment and it is used instead. Keep the key restricted to
 * the temple's domain — anything in a NEXT_PUBLIC_ variable is public.
 */
export function getMapEmbedUrl(): string {
  const configured = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL;
  if (configured) return configured;

  const query = temple.coordinates
    ? `${temple.coordinates.lat},${temple.coordinates.lng}`
    : temple.address;

  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
}
