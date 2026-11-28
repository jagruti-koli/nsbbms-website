
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import OurApproachSection from "./components/OurApproachSection";
import CampusLifeSection from "./components/CampusLifeSection";
import AchievementsSection from "./components/AchievementsSection";
import AdmissionSection from "./components/AdmissionSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <AboutSection />
      <ExperienceSection />
      <OurApproachSection />
      <CampusLifeSection />
      <AchievementsSection />
      <AdmissionSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection/ >
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}

export default App;
