"use client";

import { BentoFeatures } from "@/components/sections/bento-features";
import { CtaSection } from "@/components/sections/cta-section";
import { FeaturedCollection } from "@/components/sections/featured-collection";
import { Footer } from "@/components/sections/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { MembershipSection } from "@/components/sections/membership-section";
import { Navbar } from "@/components/sections/navbar";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { SwordScrollStory } from "@/components/sword-scroll-story";

export function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#020202] text-white">
      <Navbar />
      <main className="relative">
        <SwordScrollStory />
        <div className="relative z-10 [&>section]:relative [&>section]:z-10">
          <HeroSection />
          <BentoFeatures />
          <FeaturedCollection />
          <MembershipSection />
          <TestimonialsSection />
          <CtaSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
