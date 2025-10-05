'use client';

import CTA from "@/components/ui/landing/CTA";
import Footer from "@/components/ui/landing/Footer";
import Header from "@/components/ui/landing/Header";
import Hero from "@/components/ui/landing/Hero";
import HowItWork from "@/components/ui/landing/HowItWork";
import PricingSection from "@/components/ui/landing/PricingSection";
import WhatToAsk from "@/components/ui/landing/WhatToAsk";
import Image from "next/image";


export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero  />
      <HowItWork />
      <WhatToAsk />
      <PricingSection />
      <CTA />
      <Footer />


    </div>
  );
}
