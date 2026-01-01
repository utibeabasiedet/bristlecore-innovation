"use client";

import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import TechStackSection from "@/components/tech-stack-section";
import WhyChooseSection from "@/components/why-choose-us";
import ProcessSection from "@/components/process-section";
import TrainingSection from "@/components/training-section";
import PortfolioSection from "@/components/portfolio-section";
import AboutSection from "@/components/about";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
       <ServicesSection />
      <TechStackSection />
      <WhyChooseSection />
      <ProcessSection />
      <TrainingSection />
      <PortfolioSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
