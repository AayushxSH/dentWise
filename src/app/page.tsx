
import CTA from "@/components/landing/CTA";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import HowItWork from "@/components/landing/HowItWork";
import PricingSection from "@/components/landing/PricingSection";
import WhatToAsk from "@/components/landing/WhatToAsk";
import { currentUser } from "@clerk/nextjs/server";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Footer } from "react-day-picker";


export default async function Home() {
  const user = await currentUser();
  if(user) redirect("/dashboard")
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
