import { ContactSection } from "@/components/contact/contact-section";
import { Craftsmanship } from "@/components/craftsmanship/craftsmanship";
import { Exhibition } from "@/components/exhibition/exhibition";
import { PhotoStrip } from "@/components/exhibition/photo-strip";
import { Hero } from "@/components/hero/hero";
import { QuoteBand } from "@/components/hero/quote-band";
import { Specialties } from "@/components/hero/specialties";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Specialties />
      <Exhibition />
      <Craftsmanship />
      <PhotoStrip />
      <QuoteBand />
      <ContactSection />
    </>
  );
}
