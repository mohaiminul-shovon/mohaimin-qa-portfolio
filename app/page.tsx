import { Suspense } from "react";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import EducationSection from "@/components/sections/EducationSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";

function LoadingSection() {
  return (
    <div className="py-20 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <div className="min-h-screen relative">
        <Navbar />
        <main>
          <Suspense fallback={<LoadingSection />}>
            <HeroSection />
          </Suspense>
          <Suspense fallback={<LoadingSection />}>
            <ExperienceSection />
          </Suspense>
          <Suspense fallback={<LoadingSection />}>
            <EducationSection />
          </Suspense>
          <Suspense fallback={<LoadingSection />}>
            <SkillsSection />
          </Suspense>
          <Suspense fallback={<LoadingSection />}>
            <ProjectsSection />
          </Suspense>
          <Suspense fallback={<LoadingSection />}>
            <ContactSection />
          </Suspense>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
