"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ClientsProjectsSection } from "@/components/sections/ClientsProjectsSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function HomePageClient() {
  const [selectedRequirement, setSelectedRequirement] = useState<string | undefined>(undefined);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection onSelectRequirement={setSelectedRequirement} />
        <CapabilitiesSection />
        <ClientsProjectsSection />
        <WhyChooseUsSection />
        <ContactSection selectedRequirement={selectedRequirement} />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  );
}
