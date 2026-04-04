import HomeNavbar from "@/components/home/HomeNavbar";
import HeroSection from "@/components/home/HeroSection";
import AboutIntroSection from "@/components/home/AboutIntroSection";
import StatsSection from "@/components/home/StatsSection";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import ServicesSection from "@/components/home/ServicesSection";
import VideoTourSection from "@/components/home/VideoTourSection";
import FAQSection from "@/components/home/FAQSection";
import ContactFormSection from "@/components/home/ContactFormSection";
import CTASection from "@/components/home/CTASection";
import HomeFooter from "@/components/home/HomeFooter";

export default function Home() {
  return (
    <main className="home-page min-h-screen">
      <HomeNavbar />
      <HeroSection />
      <AboutIntroSection />
      <StatsSection />
      <FeaturedProperties />
      <ServicesSection />
      <VideoTourSection />
      <FAQSection />
      <ContactFormSection />
      <CTASection />
      <HomeFooter />
    </main>
  );
}
