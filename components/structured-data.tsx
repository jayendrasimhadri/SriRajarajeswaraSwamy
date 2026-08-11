import { temple } from "@/data/temple";
import { SITE_URL } from "@/lib/site";

/**
 * schema.org JSON-LD.
 *
 * Only verified information appears here. There is deliberately no
 * `telephone`, `openingHoursSpecification`, `geo` or `foundingDate` — that
 * data has not been provided, and fabricating it in structured data would put
 * wrong information directly into search results.
 *
 * `aggregateRating` and `review` were also removed along with the Reviews
 * section: search engines require marked-up content to be visible on the
 * page, so claiming ratings the page no longer shows would be invalid markup.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HinduTemple",
    "@id": `${SITE_URL}/#temple`,
    name: temple.name,
    alternateName: temple.teluguName,
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "XMQ8+MC8",
      addressLocality: "Chagallu",
      addressRegion: "Andhra Pradesh",
      postalCode: "534342",
      addressCountry: "IN",
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: temple.name,
    inLanguage: ["en-IN", "te-IN"],
    about: { "@id": `${SITE_URL}/#temple` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
