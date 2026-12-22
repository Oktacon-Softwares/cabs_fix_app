"use client";

import { useState } from "react";


import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";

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

      
      </>
  );
}