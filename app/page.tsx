import { Deities } from "@/components/deities";
import { Festivals } from "@/components/festivals";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { SacredNandi } from "@/components/sacred-nandi";
import { SkipLink } from "@/components/skip-link";
import { TempleHighlights } from "@/components/temple-highlights";
import { TempleHistory } from "@/components/temple-history";
import { TempleIntro } from "@/components/temple-intro";
import { Trishakti } from "@/components/trishakti";
import { Timings } from "@/components/timings";
import { VisitSection } from "@/components/visit-section";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Navbar />

      <main id="main">
        <Hero />
        <TempleIntro />
        <TempleHistory />
        <Trishakti />
        <Deities />
        <SacredNandi />
        <TempleHighlights />
        <Gallery />
        <Timings />
        <Festivals />
        <VisitSection />
      </main>

      <Footer />
    </>
  );
}
