import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import EducationResumeSection from "../components/EducationResumeSection";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import InnovationLeadershipSection from "../components/InnovationLeadershipSection";
import Navbar from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import SkillsSection from "../components/SkillsSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#040711] text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <InnovationLeadershipSection />
        <EducationResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
