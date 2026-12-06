import { About } from "@/components/About";
import { Amenities } from "@/components/Amenities";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowToBook } from "@/components/HowToBook";
import { Location } from "@/components/Location";
import { Plans } from "@/components/Plans";
import { Products } from "@/components/Products";
import { Services } from "@/components/Services";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { Testimonials } from "@/components/Testimonials";
import { site } from "@/lib/config";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Plans />
        <HowToBook />
        <Products />
        <Gallery />
        {!site.hideIllustrative ? <Amenities /> : null}
        <Testimonials />
        <Faq />
        <Location />
        <Contact />
      </main>
      <Footer />
      <StickyMobileBar />
      <FloatingWhatsApp />
    </>
  );
}
