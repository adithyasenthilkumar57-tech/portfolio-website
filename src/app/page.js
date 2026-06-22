import HeroSection from "./homepage/HeroSection";
import AboutSection from "./homepage/AboutSection";
import SkillsSection from "./homepage/SkillsSection";
import ContactSection from "./homepage/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
