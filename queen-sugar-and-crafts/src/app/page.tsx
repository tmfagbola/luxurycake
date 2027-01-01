import { ContactSection } from "@/components/contact/contact-section";
import { Craftsmanship } from "@/components/craftsmanship/craftsmanship";
import { Exhibition } from "@/components/exhibition/exhibition";
import { PhotoCarousel } from "@/components/exhibition/photo-carousel";
import { Hero } from "@/components/hero/hero";
import { QuoteBand } from "@/components/hero/quote-band";
import { Specialties } from "@/components/hero/specialties";
import { MenuSection } from "@/components/menu/menu-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Specialties />
      <Exhibition />
      <MenuSection />
      <Craftsmanship />
      <PhotoCarousel />
      <QuoteBand />
      <ContactSection />
    </>
  );
}
