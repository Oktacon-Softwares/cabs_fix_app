"use client";

import { useState } from "react";

import BackToTop from "../components/BackToTop";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import FleetSection from "../components/FleetSection";
import WhyChooseUs from "../components/WhyChooseUs";
import HowItWorks from "../components/HowItWorks";
import PromoSection from "../components/PromoSection";
import Testimonials from "../components/Testimonials";
import Statistics from "../components/Statistics";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

export default function HomePage() {
  const [selectedCab, setSelectedCab] = useState("");

  const handleBookClick = () => {
    document.getElementById("booking")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <Navbar />
      <HeroSection />

      <ServicesSection />

      <FleetSection
        onSelectCab={setSelectedCab}
        onBookClick={handleBookClick}
      />

      <WhyChooseUs />
      <HowItWorks />
      <PromoSection />
      <Testimonials />
      <Statistics />
      <FAQSection />
      <Footer />
      <WhatsAppButton />
      <BackToTop />
      </>
  );
}