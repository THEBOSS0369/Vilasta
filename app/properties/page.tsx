import type { Metadata } from "next";
import { Suspense } from "react";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeFooter from "@/components/home/HomeFooter";
import PropertiesBrowser from "@/components/properties/PropertiesBrowser";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";
import { FadeIn } from "@/components/academy/CourseAnimations";

export const metadata: Metadata = {
  title: "Latest Properties | Vilasta Real Estate",
  description:
    "Browse Vilasta's curated collection of luxury estates, including our newest handpicked property listings.",
};

export default function PropertiesPage() {
  return (
    <main className="home-page">
      <HomeNavbar />
      
      {/* Dynamic Properties Browser Dashboard */}
      <Suspense fallback={<div className="h-[500px] flex items-center justify-center">Loading properties...</div>}>
        <PropertiesBrowser />
      </Suspense>

      <FadeIn delay={0.1}>
        <FAQSection />
      </FadeIn>
      
      <FadeIn delay={0.1}>
        <CTASection />
      </FadeIn>

      <HomeFooter />
    </main>
  );
}
