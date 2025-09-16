"use client";

import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { ContactHeader } from "../../components/contact/ContactHeader";
import { HeroSection } from "../../components/contact/HeroSection";
import { ContactInfoSection } from "../../components/contact/ContactInfoSection";
import { ContactFormAndMapSection } from "../../components/contact/ContactFormAndMapSection";
import { FaqSection } from "../../components/contact/FaqSection";
import { SocialsSection } from "../../components/contact/SocialsSection";
import { CtaSection } from "../../components/contact/CtaSection";
import { ContactFooter } from "../../components/contact/ContactFooter";

export default function ContactPage() {
  const isVisible = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div className="min-h-screen bg-black text-white font-inter">
      <ContactHeader />
      <main>
        <HeroSection isVisible={isVisible.hero} />
        <ContactInfoSection isVisible={isVisible.info} />
        <ContactFormAndMapSection isVisible={isVisible.form} />
        <FaqSection isVisible={isVisible.faq} />
        <SocialsSection isVisible={isVisible.social} />
        <CtaSection isVisible={isVisible.cta} />
      </main>
      <ContactFooter />
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        html {
          scroll-behavior: smooth;
        }
        
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
