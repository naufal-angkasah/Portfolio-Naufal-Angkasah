"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import CertificatesSection from "@/components/CertificatesSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import HowIWorkSection from "@/components/HowIWorkSection";
import OceanDivider from "@/components/OceanDivider";
import OceanDepthHUD from "@/components/OceanDepthHUD";

import { LanguageProvider } from "@/context/LanguageContext";
import { ReadyProvider } from "@/context/ReadyContext";

const DeepOceanSequence = dynamic(() => import("@/components/DeepOceanSequence"), { ssr: false });
const SeaCreatures = dynamic(() => import("@/components/SeaCreatures"), { ssr: false });
const NeuralBackground = dynamic(() => import("@/components/ui/flow-field-background"), { ssr: false });

export default function HomePage() {
  return (
    <ReadyProvider>
      <LanguageProvider>
        <main className="relative isolate min-h-screen overflow-hidden text-slate-100">
          {/* Loading Screen */}
          <LoadingScreen />

          {/* Fixed Deep Ocean Scroll-Driven Image Sequence (60 WebP Frames: 0m -> 6,500m) */}
          <DeepOceanSequence />

          {/* Bioluminescent Plankton Particle Layer — transparent scroll parallax + cursor repulsion */}
          <div className="fixed inset-0 -z-10 pointer-events-none">
            <NeuralBackground
              color="#22d3ee"
              particleCount={110}
              speed={0.48}
              bgColor="#031226"
              className="opacity-55"
            />
          </div>

          {/* Habitat-Synchronized Sea Creatures Layer */}
          <SeaCreatures />

          {/* Live Ocean Depth Telemetry HUD (Desktop) */}
          <OceanDepthHUD />

          {/* Navigation */}
          <Navbar />

          {/* ═══ THE DEEP DIVE JOURNEY (0m Sunlight -> 6,500m Hadal Trench) ═══ */}
          {/* 0m — Sunlight Surface */}
          <HeroSection />

          {/* 200m — Coral Shelf: Flagship Portfolio Showcase */}
          <OceanDivider depth="-200m" zone="Coral Shelf" subtitle="Flagship Works" />
          <FeaturedProjects />

          {/* 800m — Twilight Zone: Profile & Services */}
          <OceanDivider depth="-800m" zone="Twilight Zone" subtitle="Identity & Craft" />
          <AboutSection />

          {/* 2,000m — Midnight Lab: Tech Arsenal & Education */}
          <OceanDivider depth="-2,000m" zone="Midnight Lab" subtitle="Tech Arsenal" />
          <SkillsSection />

          {/* 3,200m — Deep Current: Professional Journey */}
          <OceanDivider depth="-3,200m" zone="Deep Current" subtitle="Career Journey" />
          <ExperienceSection />

          {/* 4,500m — Abyssal Vault: Verified Certifications */}
          <OceanDivider depth="-4,500m" zone="Abyssal Vault" subtitle="Achievements" />
          <CertificatesSection />

          {/* 5,400m — Abyssal Principles: Collaboration Style */}
          <OceanDivider depth="-5,400m" zone="Abyssal Plain" subtitle="How I Work" />
          <HowIWorkSection />

          {/* 6,500m — Hadal Sanctuary: Contact & Collaboration */}
          <OceanDivider depth="-6,500m" zone="Hadal Trench" subtitle="Get In Touch" />
          <ContactSection />

          <Footer />
        </main>
      </LanguageProvider>
    </ReadyProvider>
  );
}
