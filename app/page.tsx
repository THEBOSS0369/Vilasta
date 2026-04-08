import HomeNavbar from "@/components/home/HomeNavbar";
import HeroSection from "@/components/home/HeroSection";
import AboutIntroSection from "@/components/home/AboutIntroSection";

import FeaturedProperties from "@/components/home/FeaturedProperties";
import ServicesSection from "@/components/home/ServicesSection";
import VideoTourSection from "@/components/home/VideoTourSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";
import ContactFormSection from "@/components/home/ContactFormSection";
import CTASection from "@/components/home/CTASection";
import HomeFooter from "@/components/home/HomeFooter";
import { FadeIn } from "@/components/academy/CourseAnimations";

export default function Home() {
  return (
    <main className="home-page min-h-screen">
      <HomeNavbar />
      <HeroSection />
      
      <FadeIn delay={0.1}>
        <AboutIntroSection />
      </FadeIn>

      <FadeIn delay={0.1}>
        <FeaturedProperties />
      </FadeIn>

      <FadeIn delay={0.1}>
        <ServicesSection />
      </FadeIn>

      <FadeIn delay={0.1}>
        <VideoTourSection />
      </FadeIn>

      <FadeIn delay={0.1}>
        <TestimonialsSection />
      </FadeIn>

      <FadeIn delay={0.1}>
        <FAQSection />
      </FadeIn>

      {/* <ContactFormSection /> */}
      
      <FadeIn delay={0.1}>
        <CTASection />
      </FadeIn>
      
      <HomeFooter />
    </main>
  );
}
