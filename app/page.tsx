import type { Metadata } from "next";
import HomeNavbar from "@/components/home/HomeNavbar";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import HomeFooter from "@/components/home/HomeFooter";

export const metadata: Metadata = {
  title: "Vilasta | India's Premier Luxury Real Estate Platform",
  description:
    "Discover exclusive luxury properties across India's most prestigious cities. Villas, penthouses, apartments — curated by Vilasta's expert agents.",
};

export default function HomePage() {
  return (
    <main className="home-page">
      <HomeNavbar />
      <HeroSection />
      <FeaturedProperties />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
      <HomeFooter />
    </main>
  );
}
