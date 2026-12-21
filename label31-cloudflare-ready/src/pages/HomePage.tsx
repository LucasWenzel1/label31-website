import { useEffect } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollChrome } from "@/components/layout/ScrollChrome";
import { AboutSection } from "@/components/sections/AboutSection";
import { ArtistsSection } from "@/components/sections/ArtistsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { FormatsSection } from "@/components/sections/FormatsSection";
import { FormatTicker } from "@/components/sections/FormatTicker";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MerchTeaserSection } from "@/components/sections/MerchTeaserSection";
import { OutroMarquee } from "@/components/sections/OutroMarquee";
import { StatementBreak } from "@/components/sections/StatementBreak";

interface HomePageProps {
  onOpenCookieSettings: () => void;
}

export function HomePage({ onOpenCookieSettings }: HomePageProps) {
  useEffect(() => {
    document.title = "LABEL.31 — Electronic Music Events Darmstadt";
  }, []);

  return (
    <>
      <ScrollChrome />
      <Navbar />
      <main>
        <HeroSection />
        <EventsSection />
        <FormatTicker />
        <AboutSection />
        <FormatsSection />
        <StatementBreak />
        <GallerySection />
        <ArtistsSection />
        <MerchTeaserSection />
        <ContactSection />
        <OutroMarquee />
      </main>
      <Footer onOpenCookieSettings={onOpenCookieSettings} />
    </>
  );
}
