import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Noto_Sans_Telugu,
  Noto_Serif_Telugu,
  Playfair_Display,
} from "next/font/google";

import { StructuredData } from "@/components/structured-data";
import { temple } from "@/data/temple";
import { LanguageProvider } from "@/lib/language-context";
import { SITE_URL } from "@/lib/site";

import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  display: "swap",
  variable: "--font-noto-telugu",
});

const notoTeluguSerif = Noto_Serif_Telugu({
  subsets: ["telugu"],
  display: "swap",
  variable: "--font-noto-telugu-serif",
});

const title = `${temple.name}, Chagallu | ${temple.teluguName}`;
const description =
  "Sri Rajarajeswara Swamy Temple in Chagallu, Andhra Pradesh — a sacred Trishakti Peetham revering Saraswati Devi, Parvati Devi and Lakshmi Devi, with shrines of Lord Hanuman and the Navagrahas and an ancient stone Nandi.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${temple.name}`,
  },
  description,
  applicationName: temple.name,
  keywords: [
    "Sri Rajarajeswara Swamy Temple",
    "Sri Rajarajeswara Swamy Temple Chagallu",
    "Chagallu temple",
    "Shiva temple Chagallu",
    "Chagallu Andhra Pradesh temple",
    "శ్రీ రాజరాజేశ్వర స్వామి ఆలయం",
    "చాగల్లు ఆలయం",
    "Trishakti Peetham",
    "Shakti Peetham Chagallu",
    "Rajaraja Narendra",
    "త్రిశక్తి పీఠం",
  ],
  authors: [{ name: temple.name }],
  category: "Religion & Spirituality",
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "te-IN": "/",
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: temple.name,
    title,
    description,
    locale: "en_IN",
    alternateLocale: ["te_IN"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#c96a18",
  width: "device-width",
  initialScale: 1,
  // Never block pinch-zoom: capping the scale is an accessibility failure.
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      // The bootstrap script below deliberately rewrites `lang` and adds
      // `data-js` before React hydrates, so this element's attributes will
      // not match the server HTML. Scoped to <html> itself; children are
      // still hydration-checked normally.
      suppressHydrationWarning
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${notoTelugu.variable} ${notoTeluguSerif.variable}`}
    >
      <body className="antialiased">
        {/*
          Runs before the page is painted. It marks the document as
          JavaScript-capable (scroll reveals only hide content when this is
          set) and applies the stored language to <html lang> immediately, so
          assistive technology never sees a stale language.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;d.dataset.js="true";var l=localStorage.getItem("srrst-language");if(l==="te"||l==="en"){d.lang=l;}}catch(e){}})();`,
          }}
        />
        <StructuredData />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
