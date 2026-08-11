/**
 * Bilingual copy for the whole site.
 *
 * `en` is the source of truth for the shape; `te` is type-checked against it,
 * so adding an English key without its Telugu counterpart is a compile error.
 * Keep UI strings here rather than inline in components.
 */

export const LANGUAGES = ["en", "te"] as const;
export type Language = (typeof LANGUAGES)[number];

export const languageNames: Record<Language, string> = {
  en: "English",
  te: "తెలుగు",
};

/**
 * Abbreviations for the narrowest screens, where the full names crowd out the
 * temple name. The full name is always kept for screen readers.
 */
export const languageShortNames: Record<Language, string> = {
  en: "EN",
  te: "తె",
};

const en = {
  meta: {
    /** Used on <html lang>. */
    htmlLang: "en",
    skipToContent: "Skip to main content",
    languageLabel: "Language",
    switchTo: "Switch to Telugu",
  },

  nav: {
    home: "Home",
    about: "About",
    deities: "Deities",
    gallery: "Gallery",
    visit: "Visit",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
  },

  actions: {
    getDirections: "Get Directions",
    exploreTemple: "Explore Temple",
    viewGallery: "View Gallery",
    viewOnMaps: "View on Google Maps",
    close: "Close",
    previous: "Previous image",
    next: "Next image",
    backToTop: "Back to top",
  },

  common: {
    updatedSoon: "Information will be updated soon.",
    photoComingSoon: "Photograph to be added",
    templeInformation: "Temple information",
  },

  hero: {
    mantra: "ఓం నమః శివాయ",
    title: "Sri Rajarajeswara Swamy Temple",
    titleAlt: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయం",
    tagline: "A sacred temple of Sri Rajarajeswara Swamy and Trishakti in Chagallu.",
    location: "Chagallu, Andhra Pradesh",
    scrollHint: "Scroll to explore",
  },

  intro: {
    eyebrow: "About the Temple",
    heading: "A Sacred Temple of Trishakti",
    headingAlt: "త్రిశక్తి సన్నిధితో పవిత్రమైన ఆలయం",
    body: "Sri Rajarajeswara Swamy Temple stands in Chagallu, Andhra Pradesh, as a sacred Shakti Peetham. Sri Rajarajeswara Swamy is the principal deity, and the temple is revered for the divine presence of Trishakti — Saraswati Devi, Parvati Devi and Lakshmi Devi.",
    bodySecondary:
      "Within the temple, devotees also worship Lord Hanuman and the Navagrahas. An ancient stone Nandi, beautifully carved and deeply associated with Lord Shiva, stands as one of the temple's most memorable sights.",
  },

  history: {
    eyebrow: "Heritage",
    heading: "Temple History",
    headingAlt: "ఆలయ చరిత్ర",
    body: "Sri Rajarajeswara Swamy Temple holds a special place in the spiritual heritage of Chagallu. The temple is traditionally associated with Rajaraja Narendra, a king of the region, who is said to have built this sacred temple.",
    founderLabel: "Traditionally associated with",
    founderName: "Rajaraja Narendra",
    note: "Further details of the temple's history will be published here as the temple administration shares them.",
  },

  trishakti: {
    eyebrow: "Shakti Peetham",
    heading: "Trishakti Peetham",
    headingAlt: "త్రిశక్తి పీఠం",
    body: "Sri Rajarajeswara Swamy Temple is a sacred Shakti Peetham where the divine presence of Trishakti — Saraswati Devi, Parvati Devi and Lakshmi Devi — is revered. The presence of these three forms of Divine Shakti gives the temple a distinctive spiritual significance.",
    formsLabel: "The three forms of Divine Shakti",
  },

  nandi: {
    eyebrow: "Sacred Nandi",
    heading: "The Sacred Nandi",
    headingAlt: "పవిత్రమైన నంది",
    body: "One of the most captivating features of Sri Rajarajeswara Swamy Temple is its ancient stone Nandi. Beautifully carved and deeply associated with Lord Shiva, this sacred Nandi stands as a striking presence within the temple and adds to the spiritual beauty of the temple surroundings.",
    caption: "An ancient stone Nandi",
    captionAlt: "ప్రాచీనమైన రాతి నంది",
    imageAlt: "The ancient stone Nandi at Sri Rajarajeswara Swamy Temple, Chagallu",
  },

  highlights: {
    eyebrow: "Temple Highlights",
    heading: "Sacred Highlights",
    items: {
      peetham: {
        title: "Trishakti Peetham",
        body: "Saraswati Devi · Parvati Devi · Lakshmi Devi",
      },
      deity: {
        title: "Sri Rajarajeswara Swamy",
        body: "The principal deity of the temple.",
      },
      nandi: {
        title: "Ancient Stone Nandi",
        body: "A beautifully carved ancient stone Nandi associated with Lord Shiva.",
      },
      heritage: {
        title: "Temple Heritage",
        body: "Traditionally associated with Rajaraja Narendra.",
      },
      shrines: {
        title: "Sacred Shrines",
        body: "Lord Hanuman and the Navagrahas are also revered within the temple.",
      },
    },
  },

  deities: {
    eyebrow: "Deities",
    heading: "Sacred Deities",
    headingAlt: "ఆలయంలోని దేవతా స్వరూపాలు",
    intro: "The sacred forms revered at Sri Rajarajeswara Swamy Temple.",
    principalLabel: "Principal deity",
    trishaktiLabel: "Trishakti",
    shrineLabel: "Sacred shrine",
    trishaktiGroupHeading: "Trishakti",
    shrineGroupHeading: "Other Sacred Shrines",
  },

  gallery: {
    eyebrow: "Gallery",
    heading: "Temple Gallery",
    subheading: "A glimpse of the sacred surroundings",
    lightboxLabel: "Temple gallery viewer",
    imageCounter: "Image {current} of {total}",
  },

  timings: {
    eyebrow: "Darshan",
    heading: "Temple Timings",
    headingAlt: "ఆలయ దర్శన వేళలు",
  },

  festivals: {
    eyebrow: "Calendar",
    heading: "Festivals & Spiritual Events",
    headingAlt: "పండుగలు & ఆధ్యాత్మిక కార్యక్రమాలు",
    pending: "Festival and event details will be updated by the temple administration.",
  },

  visit: {
    eyebrow: "Visit",
    heading: "Plan Your Visit",
    headingAlt: "ఆలయాన్ని సందర్శించండి",
    intro: "Visit Sri Rajarajeswara Swamy Temple in Chagallu.",
    locationLabel: "Temple Location",
    timingsLabel: "Temple Timings",
    mapNote: "Opens Google Maps directions to the temple address.",
    mapTitle: "Sri Rajarajeswara Swamy Temple location map",
  },

  footer: {
    templeName: "Sri Rajarajeswara Swamy Temple",
    templeNameAlt: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయం",
    location: "Chagallu, Andhra Pradesh",
    mantra: "ॐ नमः शिवाय",
    copyright: "© 2026 Sri Rajarajeswara Swamy Temple, Chagallu. All rights reserved.",
  },
} as const;

/**
 * Every other language must provide exactly the keys `en` provides, all the
 * way down. Omitting or misspelling a nested key is a compile error.
 */
type DeepShape<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : DeepShape<T[K]>;
};

const te = {
  meta: {
    htmlLang: "te",
    skipToContent: "ముఖ్య విషయానికి వెళ్లండి",
    languageLabel: "భాష",
    switchTo: "ఇంగ్లీషుకు మార్చండి",
  },

  nav: {
    home: "హోమ్",
    about: "ఆలయం గురించి",
    deities: "దేవతలు",
    gallery: "చిత్రమాలిక",
    visit: "సందర్శన",
    openMenu: "మెనూ తెరవండి",
    closeMenu: "మెనూ మూసివేయండి",
    menuTitle: "మెనూ",
  },

  actions: {
    getDirections: "మార్గం తెలుసుకోండి",
    exploreTemple: "ఆలయాన్ని చూడండి",
    viewGallery: "చిత్రమాలిక చూడండి",
    viewOnMaps: "గూగుల్ మ్యాప్స్‌లో చూడండి",
    close: "మూసివేయి",
    previous: "మునుపటి చిత్రం",
    next: "తదుపరి చిత్రం",
    backToTop: "పైకి వెళ్లండి",
  },

  common: {
    updatedSoon: "సమాచారం త్వరలో అందించబడుతుంది.",
    photoComingSoon: "చిత్రం త్వరలో జోడించబడుతుంది",
    templeInformation: "ఆలయ సమాచారం",
  },

  hero: {
    mantra: "ఓం నమః శివాయ",
    title: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయం",
    titleAlt: "Sri Rajarajeswara Swamy Temple",
    tagline: "చాగల్లులో శ్రీ రాజరాజేశ్వర స్వామి మరియు త్రిశక్తి సన్నిధితో పవిత్రమైన క్షేత్రం.",
    location: "చాగల్లు, ఆంధ్రప్రదేశ్",
    scrollHint: "మరింత తెలుసుకోండి",
  },

  intro: {
    eyebrow: "ఆలయం గురించి",
    heading: "త్రిశక్తి సన్నిధితో పవిత్రమైన ఆలయం",
    headingAlt: "A Sacred Temple of Trishakti",
    body: "ఆంధ్రప్రదేశ్‌లోని చాగల్లులో వెలసిన శ్రీ రాజరాజేశ్వర స్వామి ఆలయం పవిత్రమైన శక్తిపీఠంగా ప్రసిద్ధి చెందింది. ఇక్కడ మూలవిరాట్ శ్రీ రాజరాజేశ్వర స్వామి కాగా, త్రిశక్తి స్వరూపాలైన సరస్వతి దేవి, పార్వతి దేవి మరియు లక్ష్మి దేవి సన్నిధి ఈ ఆలయ ప్రత్యేకత.",
    bodySecondary:
      "ఆలయ ప్రాంగణంలో భక్తులు శ్రీ హనుమంతుడిని మరియు నవగ్రహాలను కూడా ఆరాధిస్తారు. శివునితో ఆధ్యాత్మిక అనుబంధం కలిగిన, ఎంతో అందంగా చెక్కబడిన ప్రాచీనమైన రాతి నంది ఈ ఆలయంలో ప్రత్యేకంగా ఆకట్టుకునే దృశ్యాలలో ఒకటి.",
  },

  history: {
    eyebrow: "వారసత్వం",
    heading: "ఆలయ చరిత్ర",
    headingAlt: "Temple History",
    body: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయం చాగల్లు ప్రాంతంలోని ఆధ్యాత్మిక వారసత్వంలో ప్రత్యేక స్థానం కలిగిన పవిత్ర క్షేత్రం. ఈ ఆలయాన్ని రాజరాజ నరేంద్రుడు నిర్మించినట్లు ఆలయ సంప్రదాయం తెలియజేస్తుంది.",
    founderLabel: "ఆలయ సంప్రదాయం ప్రకారం",
    founderName: "రాజరాజ నరేంద్రుడు",
    note: "ఆలయ చరిత్రకు సంబంధించిన మరిన్ని వివరాలు ఆలయ నిర్వహణ అందించిన వెంటనే ఇక్కడ ప్రచురించబడతాయి.",
  },

  trishakti: {
    eyebrow: "శక్తిపీఠం",
    heading: "త్రిశక్తి పీఠం",
    headingAlt: "Trishakti Peetham",
    body: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయం పవిత్రమైన శక్తిపీఠంగా ప్రసిద్ధి చెందింది. ఇక్కడ త్రిశక్తి స్వరూపాలైన సరస్వతి దేవి, పార్వతి దేవి మరియు లక్ష్మి దేవిని భక్తులు ఆరాధిస్తారు. ఈ త్రిశక్తి సన్నిధి ఆలయానికి ప్రత్యేకమైన ఆధ్యాత్మిక ప్రాముఖ్యతను అందిస్తుంది.",
    formsLabel: "త్రిశక్తి స్వరూపాలు",
  },

  nandi: {
    eyebrow: "పవిత్ర నంది",
    heading: "పవిత్రమైన నంది",
    headingAlt: "The Sacred Nandi",
    body: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయంలో ప్రత్యేకంగా ఆకట్టుకునే అంశాలలో ప్రాచీనమైన రాతి నంది ఒకటి. ఎంతో అందంగా చెక్కబడిన ఈ పవిత్ర నంది శివునితో ఆధ్యాత్మికంగా అనుబంధం కలిగి ఉండి, ఆలయ ప్రాంగణానికి ప్రత్యేకమైన శోభను అందిస్తుంది.",
    caption: "ప్రాచీనమైన రాతి నంది",
    captionAlt: "An ancient stone Nandi",
    imageAlt: "చాగల్లులోని శ్రీ రాజరాజేశ్వర స్వామి ఆలయంలోని ప్రాచీనమైన రాతి నంది",
  },

  highlights: {
    eyebrow: "ఆలయ విశేషాలు",
    heading: "పవిత్ర విశేషాలు",
    items: {
      peetham: {
        title: "త్రిశక్తి పీఠం",
        body: "సరస్వతి దేవి · పార్వతి దేవి · లక్ష్మి దేవి",
      },
      deity: {
        title: "శ్రీ రాజరాజేశ్వర స్వామి",
        body: "ఆలయ మూలవిరాట్.",
      },
      nandi: {
        title: "ప్రాచీనమైన రాతి నంది",
        body: "శివునితో అనుబంధం కలిగిన, ఎంతో అందంగా చెక్కబడిన ప్రాచీన రాతి నంది.",
      },
      heritage: {
        title: "ఆలయ వారసత్వం",
        body: "ఆలయ సంప్రదాయం ప్రకారం రాజరాజ నరేంద్రుడితో అనుబంధం కలిగినది.",
      },
      shrines: {
        title: "ఉపాలయాలు",
        body: "ఆలయ ప్రాంగణంలో శ్రీ హనుమంతుడు మరియు నవగ్రహాలు కూడా పూజలందుకుంటారు.",
      },
    },
  },

  deities: {
    eyebrow: "దేవతలు",
    heading: "ఆలయంలోని దేవతా స్వరూపాలు",
    headingAlt: "Sacred Deities",
    intro: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయంలో పూజలందుకునే పవిత్ర దేవతా స్వరూపాలు.",
    principalLabel: "మూలవిరాట్",
    trishaktiLabel: "త్రిశక్తి",
    shrineLabel: "ఉపాలయం",
    trishaktiGroupHeading: "త్రిశక్తి",
    shrineGroupHeading: "ఇతర ఉపాలయాలు",
  },

  gallery: {
    eyebrow: "చిత్రమాలిక",
    heading: "ఆలయ చిత్రమాలిక",
    subheading: "పవిత్ర పరిసరాల ఒక దృశ్యం",
    lightboxLabel: "ఆలయ చిత్రమాలిక వీక్షణ",
    imageCounter: "{total} చిత్రాలలో {current}వ చిత్రం",
  },

  timings: {
    eyebrow: "దర్శనం",
    heading: "ఆలయ దర్శన వేళలు",
    headingAlt: "Temple Timings",
  },

  festivals: {
    eyebrow: "క్యాలెండర్",
    heading: "పండుగలు & ఆధ్యాత్మిక కార్యక్రమాలు",
    headingAlt: "Festivals & Spiritual Events",
    pending: "పండుగలు మరియు కార్యక్రమాల వివరాలు ఆలయ నిర్వహణ ద్వారా త్వరలో అందించబడతాయి.",
  },

  visit: {
    eyebrow: "సందర్శన",
    heading: "ఆలయాన్ని సందర్శించండి",
    headingAlt: "Plan Your Visit",
    intro: "చాగల్లులోని శ్రీ రాజరాజేశ్వర స్వామి ఆలయాన్ని దర్శించండి.",
    locationLabel: "ఆలయ చిరునామా",
    timingsLabel: "ఆలయ దర్శన వేళలు",
    mapNote: "ఆలయ చిరునామాకు గూగుల్ మ్యాప్స్ మార్గనిర్దేశం తెరుస్తుంది.",
    mapTitle: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయ ప్రదేశ పటం",
  },

  footer: {
    templeName: "శ్రీ రాజరాజేశ్వర స్వామి ఆలయం",
    templeNameAlt: "Sri Rajarajeswara Swamy Temple",
    location: "చాగల్లు, ఆంధ్రప్రదేశ్",
    mantra: "ॐ नमः शिवाय",
    copyright: "© 2026 శ్రీ రాజరాజేశ్వర స్వామి ఆలయం, చాగల్లు. సర్వ హక్కులు రిజర్వ్ చేయబడ్డాయి.",
  },
} as const satisfies DeepShape<typeof en>;

/** Copy dictionary shape, with literal string types widened to `string`. */
export type Translation = DeepShape<typeof en>;

export const translations: Record<Language, Translation> = { en, te };

/** Replaces {placeholders} in a copy string. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
