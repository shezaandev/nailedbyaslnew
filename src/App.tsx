import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyAsl from "./components/WhyAsl";
import ServicesSection from "./components/ServicesSection";
import EmergencyBanner from "./components/EmergencyBanner";
import StyleFinder from "./components/StyleFinder";
import BeforeAfter from "./components/BeforeAfter";
import SocialBento from "./components/SocialBento";
import FaqSection from "./components/FaqSection";
import PolicySection from "./components/PolicySection";
import HowItWorks from "./components/HowItWorks";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import { motion } from "motion/react";
import { Sparkles, Calendar, Clock, Smile } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [preselectedCategoryId, setPreselectedCategoryId] = useState("");
  const [preselectedServiceName, setPreselectedServiceName] = useState("");

  // Smooth scroll helper for navbar action clicks
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of the sticky navbar
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Scrollspy logic to automatically highlight navbar item active in viewport
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "services", "policy", "gallery", "booking"];
      const scrollPosition = window.scrollY + 120; // include navbar height cushion

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handler for category configurations in the service strip
  const handleBookWithCategory = (catId: string) => {
    setPreselectedCategoryId(catId);
    scrollToId("booking");
  };

  const handleBookWithService = (serviceName: string) => {
    setPreselectedServiceName(serviceName);
    scrollToId("booking");
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-body font-dmsans selection:bg-accent-pink selection:text-white antialiased overflow-x-hidden">
      
      {/* SECTION 1: NAVIGATION */}
      <Navbar 
        onBookClick={() => scrollToId("booking")} 
        activeSection={activeSection} 
      />

      {/* SECTION 2: HERO */}
      <Hero 
        onBookClick={() => scrollToId("booking")}
        onServicesClick={() => scrollToId("services")}
      />

      {/* SECTION D: WHY ASL (Differentiator section) */}
      <WhyAsl />

      {/* SECTION 3: SERVICES STRIP */}
      <ServicesSection onBookItemClick={handleBookWithCategory} />

      {/* SECTION F1: EMERGENCY CTA STRIP (First placement) */}
      <EmergencyBanner />

      {/* SECTION A: STYLE FINDER QUIZ */}
      <StyleFinder onBookService={handleBookWithService} />

      {/* SECTION B: BEFORE & AFTER SLIDER */}
      <BeforeAfter />

      {/* SECTION 4: CLIENT LOVE bento gallery */}
      <SocialBento />

      {/* SECTION C: FAQ Accordion */}
      <FaqSection />

      {/* SECTION F2: EMERGENCY CTA STRIP (Second placement) */}
      <EmergencyBanner />

      {/* SECTION 5: POLICY */}
      <PolicySection />

      {/* SECTION E: HOW IT WORKS process flow */}
      <HowItWorks onStartClick={() => scrollToId("booking")} />

      {/* SECTION 6: MULTI-STEP BOOKING FORM */}
      <div className="bg-bg-primary py-12 relative overflow-hidden">
        {/* Floating background decorative ✦ symbols matching aesthetics */}
        <div className="absolute right-[12%] top-20 text-accent-pink/15 text-3xl font-serif">✦</div>
        <div className="absolute left-[8%] bottom-16 text-accent-pink/15 text-4xl font-serif">+</div>

        <BookingForm 
          preselectedCategoryId={preselectedCategoryId}
          onResetPreselected={() => setPreselectedCategoryId("")}
          preselectedServiceName={preselectedServiceName}
          onResetPreselectedService={() => setPreselectedServiceName("")}
        />
      </div>

      {/* SECTION 7: FOOTER */}
      <Footer onBookClick={() => scrollToId("booking")} />

    </div>
  );
}
